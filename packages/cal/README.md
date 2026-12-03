# @corsair-dev/cal

Cal plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/cal
```

## Pagination and authentication

Use `bookings.list({ limit: 25 })` for the first page and pass `pagination.nextCursor` as `cursor` for the next page. Calls with `take` or `skip` use the legacy offset API. Use one pagination mode per call.

The default is `api_key`. With `oauth_2`, register an OAuth client in Cal.com and wait for Cal's approval before other users connect. Set `oauthScopes` to a subset of the scopes registered on your client. The defaults request profile, booking, event type, and schedule reads. Team, organization, and write scopes are opt-in. Public clients use PKCE.

## API coverage

This plugin exposes 419 operations from the Cal.com API v2 snapshot. It omits the deprecated Platform routes, including the managed-user refresh route, and Managed Orgs, which is available to existing Platform customers. OAuth client discovery and token exchange are reserved for authentication. Calendar, conferencing, and Stripe OAuth callback URLs belong to their interactive flows. Rotating the active API key through the API would revoke the stored credential, so that route is excluded.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `allowlists.get` | `cal.api.allowlists.get` | `read` | Get the Cal.com IP allowlist of one service. |
| `allowlists.list` | `cal.api.allowlists.list` | `read` | Get the Cal.com IP allowlists. |
| `bookingAttendees.add` | `cal.api.bookingAttendees.add` | `destructive` | Add an attendee and send their booking invitation. |
| `bookingAttendees.get` | `cal.api.bookingAttendees.get` | `read` | Get a specific attendee for a booking. |
| `bookingAttendees.list` | `cal.api.bookingAttendees.list` | `read` | Get all attendees for a booking. |
| `bookingEmailVerification.checkRequired` | `cal.api.bookingEmailVerification.checkRequired` | `read` | Check if email verification is required. |
| `bookingEmailVerification.sendCode` | `cal.api.bookingEmailVerification.sendCode` | `destructive` | Send email verification code. |
| `bookingEmailVerification.verifyCode` | `cal.api.bookingEmailVerification.verifyCode` | `write` | Verify email with code. |
| `bookings.addGuests` | `cal.api.bookings.addGuests` | `destructive` | Add guests to a booking and send their invitations. |
| `bookings.cancel` | `cal.api.bookings.cancel` | `destructive` | Cancel a booking or recurrence and notify its participants. |
| `bookings.confirm` | `cal.api.bookings.confirm` | `destructive` | Confirm a pending booking and send the confirmation to its attendees. |
| `bookings.confirmSeats` | `cal.api.bookings.confirmSeats` | `destructive` | Confirm waiting seats and email their attendees. |
| `bookings.create` | `cal.api.bookings.create` | `destructive` | Create a regular, recurring, seated or instant booking and notify participants as configured. |
| `bookings.decline` | `cal.api.bookings.decline` | `destructive` | Decline a booking request and notify the attendee. |
| `bookings.declineSeats` | `cal.api.bookings.declineSeats` | `destructive` | Decline seats and email the affected attendees. |
| `bookings.get` | `cal.api.bookings.get` | `read` | Get a booking. |
| `bookings.getBySeat` | `cal.api.bookings.getBySeat` | `read` | Get a booking by seat UID. |
| `bookings.getCalendarLinks` | `cal.api.bookings.getCalendarLinks` | `read` | Get 'Add to Calendar' links for a booking. |
| `bookings.getRoutingTrace` | `cal.api.bookings.getRoutingTrace` | `read` | Get the routing trace for a booking. |
| `bookings.list` | `cal.api.bookings.list` | `read` | List bookings using filters and cursor pagination, or use take and skip with the legacy API version. |
| `bookings.listConferencingSessions` | `cal.api.bookings.listConferencingSessions` | `read` | Get Video Meeting Sessions. |
| `bookings.listRecordings` | `cal.api.bookings.listRecordings` | `read` | Get all the recordings for the booking. |
| `bookings.listReferences` | `cal.api.bookings.listReferences` | `read` | Get booking references. |
| `bookings.listTranscripts` | `cal.api.bookings.listTranscripts` | `read` | Get Cal Video real time transcript download links for the booking. |
| `bookings.markAbsent` | `cal.api.bookings.markAbsent` | `destructive` | Mark the host or attendees as absent and trigger configured no-show workflows. |
| `bookings.reassign` | `cal.api.bookings.reassign` | `destructive` | Reassign the booking and notify the affected hosts. |
| `bookings.reassignToHost` | `cal.api.bookings.reassignToHost` | `destructive` | Assign the booking to a specified host and notify the affected hosts. |
| `bookings.requestReschedule` | `cal.api.bookings.requestReschedule` | `destructive` | Cancel the booking and email the attendee a link to choose a new time. |
| `bookings.reschedule` | `cal.api.bookings.reschedule` | `destructive` | Move a booking or seat to a new time and notify the participants. |
| `bookings.updateLocation` | `cal.api.bookings.updateLocation` | `destructive` | Change the booking location and send the updated calendar invitation. |
| `calendarEvents.get` | `cal.api.calendarEvents.get` | `read` | Get meeting details from calendar. |
| `calendarEvents.update` | `cal.api.calendarEvents.update` | `write` | Update meeting details in calendar. |
| `calendars.checkConnection` | `cal.api.calendars.checkConnection` | `read` | Check a calendar connection. |
| `calendars.checkIcsFeed` | `cal.api.calendars.checkIcsFeed` | `read` | Check an ICS feed. |
| `calendars.disconnect` | `cal.api.calendars.disconnect` | `destructive` | Disconnect a calendar. |
| `calendars.getConnectUrl` | `cal.api.calendars.getConnectUrl` | `read` | Get OAuth connect URL. |
| `calendars.list` | `cal.api.calendars.list` | `read` | Get all calendars. |
| `calendars.listBusyTimes` | `cal.api.calendars.listBusyTimes` | `read` | Get busy times. |
| `calendars.saveCredentials` | `cal.api.calendars.saveCredentials` | `write` | Save Apple calendar credentials. |
| `calendars.saveIcsFeed` | `cal.api.calendars.saveIcsFeed` | `write` | Save an ICS feed. |
| `conferencing.connect` | `cal.api.conferencing.connect` | `write` | Connect your conferencing application. |
| `conferencing.default` | `cal.api.conferencing.default` | `write` | Set your default conferencing application. |
| `conferencing.disconnect` | `cal.api.conferencing.disconnect` | `destructive` | Disconnect your conferencing application. |
| `conferencing.getAuthUrl` | `cal.api.conferencing.getAuthUrl` | `read` | Get OAuth conferencing app auth URL. |
| `conferencing.getDefault` | `cal.api.conferencing.getDefault` | `read` | Get your default conferencing application. |
| `conferencing.list` | `cal.api.conferencing.list` | `read` | List your conferencing applications. |
| `contacts.addTag` | `cal.api.contacts.addTag` | `write` | Add a tag to a contact. |
| `contacts.create` | `cal.api.contacts.create` | `write` | Add a personal contact. |
| `contacts.createTag` | `cal.api.contacts.createTag` | `write` | Create a contact tag. |
| `contacts.delete` | `cal.api.contacts.delete` | `destructive` | Remove a personal contact. |
| `contacts.dismissSuggestion` | `cal.api.contacts.dismissSuggestion` | `destructive` | Dismiss a suggested contact. |
| `contacts.getNote` | `cal.api.contacts.getNote` | `read` | Get a personal contact's note. |
| `contacts.list` | `cal.api.contacts.list` | `read` | List personal contacts. |
| `contacts.listMeetings` | `cal.api.contacts.listMeetings` | `read` | Get a personal contact's meeting history. |
| `contacts.listSuggestions` | `cal.api.contacts.listSuggestions` | `read` | List suggested contacts. |
| `contacts.listTags` | `cal.api.contacts.listTags` | `read` | List contact tags. |
| `contacts.removeTag` | `cal.api.contacts.removeTag` | `destructive` | Remove a tag from a contact. |
| `contacts.update` | `cal.api.contacts.update` | `write` | Update a personal contact. |
| `credits.charge` | `cal.api.credits.charge` | `destructive` | Charge credits. |
| `credits.getAvailable` | `cal.api.credits.getAvailable` | `read` | Check available credits. |
| `destinationCalendars.replace` | `cal.api.destinationCalendars.replace` | `write` | Update destination calendars. |
| `discover.bookBusiness` | `cal.api.discover.bookBusiness` | `destructive` | Ask Cal to book on a business’s website using a result from Discover. |
| `discover.callBusiness` | `cal.api.discover.callBusiness` | `destructive` | Ask Cal to call a business returned by Discover and book on the user’s behalf. |
| `discover.getListings` | `cal.api.discover.getListings` | `read` | Get Discover listings by id. |
| `discover.listFavorites` | `cal.api.discover.listFavorites` | `read` | List your Discover favorites. |
| `discover.requestService` | `cal.api.discover.requestService` | `destructive` | Request an email when a matching service provider joins Discover. |
| `discover.search` | `cal.api.discover.search` | `read` | Search Discover listings. |
| `events.approveAllRegistrations` | `cal.api.events.approveAllRegistrations` | `destructive` | Approve every pending guest. |
| `events.approveRegistration` | `cal.api.events.approveRegistration` | `destructive` | Approve a guest. |
| `events.cancel` | `cal.api.events.cancel` | `destructive` | Cancel a Cal Event and notify registered guests. |
| `events.cancelMessage` | `cal.api.events.cancelMessage` | `destructive` | Cancel a scheduled message. |
| `events.checkIn` | `cal.api.events.checkIn` | `destructive` | Check in a guest by registration id. |
| `events.checkInMany` | `cal.api.events.checkInMany` | `destructive` | Check in a guest by scanned QR token. |
| `events.countRegistrations` | `cal.api.events.countRegistrations` | `read` | Count an Event's guests. |
| `events.create` | `cal.api.events.create` | `write` | Create a draft Cal Event for the authenticated user. |
| `events.createLocation` | `cal.api.events.createLocation` | `write` | Add a location to an Event. |
| `events.declineRegistration` | `cal.api.events.declineRegistration` | `destructive` | Decline a guest. |
| `events.delete` | `cal.api.events.delete` | `destructive` | Delete an Event. |
| `events.deleteCoverImage` | `cal.api.events.deleteCoverImage` | `destructive` | Remove an Event cover image. |
| `events.deleteLocation` | `cal.api.events.deleteLocation` | `destructive` | Remove a location from an Event. |
| `events.get` | `cal.api.events.get` | `read` | Get an Event. |
| `events.getCoordinates` | `cal.api.events.getCoordinates` | `read` | Get an Event's coordinates. |
| `events.invite` | `cal.api.events.invite` | `destructive` | Send invitations to a Cal Event. |
| `events.inviteCoHost` | `cal.api.events.inviteCoHost` | `destructive` | Invite a co-host to manage a Cal Event. |
| `events.list` | `cal.api.events.list` | `read` | List Events. |
| `events.listCoHosts` | `cal.api.events.listCoHosts` | `read` | List an Event's co-hosts. |
| `events.listHostCandidates` | `cal.api.events.listHostCandidates` | `read` | Search the team members who can host an Event. |
| `events.listLocations` | `cal.api.events.listLocations` | `read` | Get an Event's locations. |
| `events.listMessages` | `cal.api.events.listMessages` | `read` | List the messages sent to an Event's guests. |
| `events.listRegistrations` | `cal.api.events.listRegistrations` | `read` | List an Event's bookings. |
| `events.publish` | `cal.api.events.publish` | `destructive` | Publish a Cal Event so guests can view it and register. |
| `events.removeCoHost` | `cal.api.events.removeCoHost` | `destructive` | Remove a co-host from an Event. |
| `events.reorderCoHosts` | `cal.api.events.reorderCoHosts` | `write` | Reorder an Event's co-hosts. |
| `events.sendMessage` | `cal.api.events.sendMessage` | `destructive` | Send or schedule a message to the selected event guests. |
| `events.undoCheckIn` | `cal.api.events.undoCheckIn` | `destructive` | Undo a guest's check-in. |
| `events.update` | `cal.api.events.update` | `write` | Update an Event. |
| `events.updateCoordinates` | `cal.api.events.updateCoordinates` | `write` | Update an Event's coordinates. |
| `events.updateLocation` | `cal.api.events.updateLocation` | `write` | Edit an Event's location. |
| `events.uploadCoverImage` | `cal.api.events.uploadCoverImage` | `write` | Upload an Event cover image. |
| `events.uploadPersonAvatar` | `cal.api.events.uploadPersonAvatar` | `write` | Upload an Event person avatar. |
| `eventTypePrivateLinks.create` | `cal.api.eventTypePrivateLinks.create` | `write` | Create a private link for an event type. |
| `eventTypePrivateLinks.delete` | `cal.api.eventTypePrivateLinks.delete` | `destructive` | Delete a private link for an event type. |
| `eventTypePrivateLinks.list` | `cal.api.eventTypePrivateLinks.list` | `read` | Get all private links for an event type. |
| `eventTypePrivateLinks.update` | `cal.api.eventTypePrivateLinks.update` | `write` | Update a private link for an event type. |
| `eventTypes.create` | `cal.api.eventTypes.create` | `write` | Create an event type. |
| `eventTypes.createBookingField` | `cal.api.eventTypes.createBookingField` | `write` | Add custom booking fields. |
| `eventTypes.delete` | `cal.api.eventTypes.delete` | `destructive` | Delete an event type. |
| `eventTypes.deleteBookingField` | `cal.api.eventTypes.deleteBookingField` | `destructive` | Delete a custom booking field. |
| `eventTypes.get` | `cal.api.eventTypes.get` | `read` | Get an event type. |
| `eventTypes.getCalendarInvites` | `cal.api.eventTypes.getCalendarInvites` | `read` | Get event-type calendar-invite templates. |
| `eventTypes.getCrmSyncErrors` | `cal.api.eventTypes.getCrmSyncErrors` | `read` | List CRM sync errors for an event type. |
| `eventTypes.getHistory` | `cal.api.eventTypes.getHistory` | `read` | Get event type history. |
| `eventTypes.getSchedulingConfig` | `cal.api.eventTypes.getSchedulingConfig` | `read` | Get scheduling configuration. |
| `eventTypes.list` | `cal.api.eventTypes.list` | `read` | List event types. |
| `eventTypes.listBookingFields` | `cal.api.eventTypes.listBookingFields` | `read` | Get booking fields. |
| `eventTypes.replaceBookingFields` | `cal.api.eventTypes.replaceBookingFields` | `write` | Replace booking fields. |
| `eventTypes.update` | `cal.api.eventTypes.update` | `write` | Update an event type. |
| `eventTypes.updateBookingFields` | `cal.api.eventTypes.updateBookingFields` | `write` | Update booking fields. |
| `eventTypes.updateCalendarInvites` | `cal.api.eventTypes.updateCalendarInvites` | `write` | Update event-type calendar-invite templates. |
| `eventTypeSequences.book` | `cal.api.eventTypeSequences.book` | `destructive` | Book a sequence. |
| `eventTypeSequences.get` | `cal.api.eventTypeSequences.get` | `read` | Get a sequence's booking page. |
| `eventTypeSequences.listSlots` | `cal.api.eventTypeSequences.listSlots` | `read` | Get a sequence's available start times. |
| `eventTypeWebhooks.create` | `cal.api.eventTypeWebhooks.create` | `write` | Create a webhook. |
| `eventTypeWebhooks.delete` | `cal.api.eventTypeWebhooks.delete` | `destructive` | Delete a webhook. |
| `eventTypeWebhooks.deleteAll` | `cal.api.eventTypeWebhooks.deleteAll` | `destructive` | Delete all webhooks. |
| `eventTypeWebhooks.get` | `cal.api.eventTypeWebhooks.get` | `read` | Get a webhook. |
| `eventTypeWebhooks.list` | `cal.api.eventTypeWebhooks.list` | `read` | Get all webhooks. |
| `eventTypeWebhooks.update` | `cal.api.eventTypeWebhooks.update` | `write` | Update a webhook. |
| `feedback.report` | `cal.api.feedback.report` | `write` | Report MCP feedback. |
| `insights.getAverageBookingDuration` | `cal.api.insights.getAverageBookingDuration` | `read` | Get average booking duration. |
| `insights.getBookingKpis` | `cal.api.insights.getBookingKpis` | `read` | Get booking KPI stats. |
| `insights.getBookingLimitUsage` | `cal.api.insights.getBookingLimitUsage` | `read` | Get booking limits usage. |
| `insights.getBookingTrends` | `cal.api.insights.getBookingTrends` | `read` | Get booking event trends. |
| `insights.getRoutingTrends` | `cal.api.insights.getRoutingTrends` | `read` | Get routed-to users per period. |
| `insights.listBookingMembers` | `cal.api.insights.listBookingMembers` | `read` | Get booking member stats. |
| `insights.listFailedBookingsByField` | `cal.api.insights.listFailedBookingsByField` | `read` | Get failed bookings by routing field. |
| `insights.listFormFieldOptions` | `cal.api.insights.listFormFieldOptions` | `read` | Get routing form field options. |
| `insights.listFormResponseHeaders` | `cal.api.insights.listFormResponseHeaders` | `read` | Get routing form response headers. |
| `insights.listFormResponses` | `cal.api.insights.listFormResponses` | `read` | Get routing form responses. |
| `insights.listFormsByStatus` | `cal.api.insights.listFormsByStatus` | `read` | Get routing forms by status. |
| `links.delete` | `cal.api.links.delete` | `destructive` | Delete a link. |
| `links.get` | `cal.api.links.get` | `read` | Get a link. |
| `me.clearBookingLimits` | `cal.api.me.clearBookingLimits` | `destructive` | Clear my booking limits. |
| `me.get` | `cal.api.me.get` | `read` | Get my profile. |
| `me.getBookingLimits` | `cal.api.me.getBookingLimits` | `read` | Get my booking limits. |
| `me.getOnboarding` | `cal.api.me.getOnboarding` | `read` | Get my onboarding. |
| `me.update` | `cal.api.me.update` | `destructive` | Update my profile. |
| `me.updateBookingLimits` | `cal.api.me.updateBookingLimits` | `write` | Update my booking limits. |
| `me.updateOnboarding` | `cal.api.me.updateOnboarding` | `write` | Update my onboarding. |
| `notifications.disconnectIMessage` | `cal.api.notifications.disconnectIMessage` | `destructive` | Remove an iMessage push subscription. |
| `notifications.disconnectSlack` | `cal.api.notifications.disconnectSlack` | `destructive` | Remove a Slack push subscription. |
| `notifications.disconnectTelegram` | `cal.api.notifications.disconnectTelegram` | `destructive` | Remove a Telegram push subscription. |
| `notifications.getIMessageConnectLink` | `cal.api.notifications.getIMessageConnectLink` | `write` | Create an iMessage push linking intent. |
| `notifications.getSlackConnectLink` | `cal.api.notifications.getSlackConnectLink` | `write` | Create a Slack push linking intent. |
| `notifications.getTelegramConnectLink` | `cal.api.notifications.getTelegramConnectLink` | `write` | Create a Telegram push linking intent. |
| `notifications.listAgentChannels` | `cal.api.notifications.listAgentChannels` | `read` | Get the agent notification channel selection. |
| `notifications.subscribeAppPush` | `cal.api.notifications.subscribeAppPush` | `write` | Register an app push subscription. |
| `notifications.unsubscribeAppPush` | `cal.api.notifications.unsubscribeAppPush` | `destructive` | Remove an app push subscription. |
| `notifications.updateAgentChannel` | `cal.api.notifications.updateAgentChannel` | `write` | Enable or disable an agent notification channel. |
| `orgAttributeOptions.assign` | `cal.api.orgAttributeOptions.assign` | `write` | Assign an attribute to a user. |
| `orgAttributeOptions.create` | `cal.api.orgAttributeOptions.create` | `write` | Create an attribute option. |
| `orgAttributeOptions.delete` | `cal.api.orgAttributeOptions.delete` | `destructive` | Delete an attribute option. |
| `orgAttributeOptions.list` | `cal.api.orgAttributeOptions.list` | `read` | Get all attribute options. |
| `orgAttributeOptions.listAssigned` | `cal.api.orgAttributeOptions.listAssigned` | `read` | Get all assigned attribute options by attribute ID. |
| `orgAttributeOptions.listAssignedBySlug` | `cal.api.orgAttributeOptions.listAssignedBySlug` | `read` | Get all assigned attribute options by attribute slug. |
| `orgAttributeOptions.listAssignmentHistory` | `cal.api.orgAttributeOptions.listAssignmentHistory` | `read` | Get attribute assignment history for a user. |
| `orgAttributeOptions.listForUser` | `cal.api.orgAttributeOptions.listForUser` | `read` | Get all attribute options for a user. |
| `orgAttributeOptions.unassign` | `cal.api.orgAttributeOptions.unassign` | `destructive` | Unassign an attribute from a user. |
| `orgAttributeOptions.update` | `cal.api.orgAttributeOptions.update` | `write` | Update an attribute option. |
| `orgAttributeOptions.updateAssignment` | `cal.api.orgAttributeOptions.updateAssignment` | `write` | Update an attribute assignment for a user. |
| `orgAttributes.create` | `cal.api.orgAttributes.create` | `write` | Create an attribute. |
| `orgAttributes.delete` | `cal.api.orgAttributes.delete` | `destructive` | Delete an attribute. |
| `orgAttributes.get` | `cal.api.orgAttributes.get` | `read` | Get an attribute. |
| `orgAttributes.list` | `cal.api.orgAttributes.list` | `read` | Get all attributes. |
| `orgAttributes.update` | `cal.api.orgAttributes.update` | `write` | Update an attribute. |
| `orgAttributeSyncHistory.list` | `cal.api.orgAttributeSyncHistory.list` | `read` | Get attribute sync history. |
| `orgAttributeSyncHistory.listForUser` | `cal.api.orgAttributeSyncHistory.listForUser` | `read` | Get sync history for a specific user. |
| `orgBookings.block` | `cal.api.orgBookings.block` | `destructive` | Block an organization booking attendee. |
| `orgBookings.list` | `cal.api.orgBookings.list` | `read` | Get organization bookings. |
| `orgBookings.report` | `cal.api.orgBookings.report` | `destructive` | Report an organization booking. |
| `orgCalendarInvites.get` | `cal.api.orgCalendarInvites.get` | `read` | Get organization calendar-invite defaults. |
| `orgCalendarInvites.update` | `cal.api.orgCalendarInvites.update` | `write` | Update organization calendar-invite defaults. |
| `orgConferencing.disconnect` | `cal.api.orgConferencing.disconnect` | `destructive` | Disconnect organization conferencing application. |
| `orgConferencing.getAuthUrl` | `cal.api.orgConferencing.getAuthUrl` | `read` | Get OAuth conferencing app's auth URL for an organization. |
| `orgConferencing.list` | `cal.api.orgConferencing.list` | `read` | List organization conferencing applications. |
| `orgDelegationCredentials.create` | `cal.api.orgDelegationCredentials.create` | `write` | Save delegation credentials for your organization. |
| `orgDelegationCredentials.delete` | `cal.api.orgDelegationCredentials.delete` | `destructive` | Delete delegation credentials of your organization. |
| `orgDelegationCredentials.get` | `cal.api.orgDelegationCredentials.get` | `read` | Get a delegation credential of your organization. |
| `orgDelegationCredentials.list` | `cal.api.orgDelegationCredentials.list` | `read` | Get all delegation credentials of your organization. |
| `orgDelegationCredentials.resetRotation` | `cal.api.orgDelegationCredentials.resetRotation` | `write` | Reset a blocked delegation credential's secret rotation state. |
| `orgDelegationCredentials.update` | `cal.api.orgDelegationCredentials.update` | `write` | Update delegation credentials of your organization. |
| `orgDelegationCredentials.verify` | `cal.api.orgDelegationCredentials.verify` | `write` | Verify a delegation credential's workspace setup. |
| `orgMemberships.create` | `cal.api.orgMemberships.create` | `destructive` | Create a membership. |
| `orgMemberships.delete` | `cal.api.orgMemberships.delete` | `destructive` | Delete a membership. |
| `orgMemberships.get` | `cal.api.orgMemberships.get` | `read` | Get a membership. |
| `orgMemberships.list` | `cal.api.orgMemberships.list` | `read` | Get all memberships. |
| `orgMemberships.update` | `cal.api.orgMemberships.update` | `write` | Update a membership. |
| `orgRolePermissions.add` | `cal.api.orgRolePermissions.add` | `write` | Add permissions to an organization role (single or batch). |
| `orgRolePermissions.list` | `cal.api.orgRolePermissions.list` | `read` | List permissions for an organization role. |
| `orgRolePermissions.remove` | `cal.api.orgRolePermissions.remove` | `destructive` | Remove a permission from an organization role. |
| `orgRolePermissions.removeMany` | `cal.api.orgRolePermissions.removeMany` | `destructive` | Remove multiple permissions from an organization role. |
| `orgRolePermissions.replace` | `cal.api.orgRolePermissions.replace` | `write` | Replace all permissions for an organization role. |
| `orgRoles.create` | `cal.api.orgRoles.create` | `write` | Create a new organization role. |
| `orgRoles.delete` | `cal.api.orgRoles.delete` | `destructive` | Delete an organization role. |
| `orgRoles.get` | `cal.api.orgRoles.get` | `read` | Get a specific organization role. |
| `orgRoles.list` | `cal.api.orgRoles.list` | `read` | Get all organization roles. |
| `orgRoles.update` | `cal.api.orgRoles.update` | `write` | Update an organization role. |
| `orgRoutingFormResponses.createAndListSlots` | `cal.api.orgRoutingFormResponses.createAndListSlots` | `write` | Create routing form response and get available slots. |
| `orgRoutingFormResponses.list` | `cal.api.orgRoutingFormResponses.list` | `read` | Get routing form responses. |
| `orgRoutingFormResponses.update` | `cal.api.orgRoutingFormResponses.update` | `write` | Update routing form response. |
| `orgRoutingForms.list` | `cal.api.orgRoutingForms.list` | `read` | Get organization routing forms. |
| `orgSchedules.list` | `cal.api.orgSchedules.list` | `read` | Get all schedules. |
| `orgSecondaryDomains.create` | `cal.api.orgSecondaryDomains.create` | `write` | Add a secondary domain to an organization. |
| `orgSecondaryDomains.delete` | `cal.api.orgSecondaryDomains.delete` | `destructive` | Remove a secondary domain from an organization. |
| `orgSecondaryDomains.get` | `cal.api.orgSecondaryDomains.get` | `read` | Get a secondary domain of an organization. |
| `orgSecondaryDomains.list` | `cal.api.orgSecondaryDomains.list` | `read` | Get all secondary domains of an organization. |
| `orgSecondaryDomains.verify` | `cal.api.orgSecondaryDomains.verify` | `write` | Verify a secondary domain of an organization. |
| `orgTeamBookings.list` | `cal.api.orgTeamBookings.list` | `read` | Get organization team bookings. |
| `orgTeamBookings.listReferences` | `cal.api.orgTeamBookings.listReferences` | `read` | Get booking references. |
| `orgTeamConferencing.connect` | `cal.api.orgTeamConferencing.connect` | `write` | Connect your conferencing application to a team. |
| `orgTeamConferencing.disconnect` | `cal.api.orgTeamConferencing.disconnect` | `destructive` | Disconnect team conferencing application. |
| `orgTeamConferencing.getAuthUrl` | `cal.api.orgTeamConferencing.getAuthUrl` | `read` | Get OAuth conferencing app's auth URL for a team. |
| `orgTeamConferencing.getDefault` | `cal.api.orgTeamConferencing.getDefault` | `read` | Get team default conferencing application. |
| `orgTeamConferencing.list` | `cal.api.orgTeamConferencing.list` | `read` | List team conferencing applications. |
| `orgTeamConferencing.setDefault` | `cal.api.orgTeamConferencing.setDefault` | `write` | Set team default conferencing application. |
| `orgTeamEventTypePrivateLinks.create` | `cal.api.orgTeamEventTypePrivateLinks.create` | `write` | Create a private link for a team event type. |
| `orgTeamEventTypePrivateLinks.delete` | `cal.api.orgTeamEventTypePrivateLinks.delete` | `destructive` | Delete a private link for a team event type. |
| `orgTeamEventTypePrivateLinks.list` | `cal.api.orgTeamEventTypePrivateLinks.list` | `read` | Get all private links for a team event type. |
| `orgTeamEventTypePrivateLinks.update` | `cal.api.orgTeamEventTypePrivateLinks.update` | `write` | Update a private link for a team event type. |
| `orgTeamEventTypes.create` | `cal.api.orgTeamEventTypes.create` | `write` | Create an organization team event type. |
| `orgTeamEventTypes.createBookingField` | `cal.api.orgTeamEventTypes.createBookingField` | `write` | Add custom organization team booking fields. |
| `orgTeamEventTypes.createPhoneCall` | `cal.api.orgTeamEventTypes.createPhoneCall` | `destructive` | Place an outbound call for an organization team event type. |
| `orgTeamEventTypes.delete` | `cal.api.orgTeamEventTypes.delete` | `destructive` | Delete an organization team event type. |
| `orgTeamEventTypes.deleteBookingField` | `cal.api.orgTeamEventTypes.deleteBookingField` | `destructive` | Delete a custom organization team booking field. |
| `orgTeamEventTypes.duplicate` | `cal.api.orgTeamEventTypes.duplicate` | `write` | Duplicate an organization team event type. |
| `orgTeamEventTypes.get` | `cal.api.orgTeamEventTypes.get` | `read` | Get an event type. |
| `orgTeamEventTypes.getCalendarInvites` | `cal.api.orgTeamEventTypes.getCalendarInvites` | `read` | Get organization team event-type calendar-invite templates. |
| `orgTeamEventTypes.list` | `cal.api.orgTeamEventTypes.list` | `read` | List organization team event types. |
| `orgTeamEventTypes.listAll` | `cal.api.orgTeamEventTypes.listAll` | `read` | Get all team event types. |
| `orgTeamEventTypes.listBookingFields` | `cal.api.orgTeamEventTypes.listBookingFields` | `read` | Get organization team booking fields. |
| `orgTeamEventTypes.replaceBookingFields` | `cal.api.orgTeamEventTypes.replaceBookingFields` | `write` | Replace organization team booking fields. |
| `orgTeamEventTypes.update` | `cal.api.orgTeamEventTypes.update` | `write` | Update an organization team event type. |
| `orgTeamEventTypes.updateBookingFields` | `cal.api.orgTeamEventTypes.updateBookingFields` | `write` | Update organization team booking fields. |
| `orgTeamEventTypes.updateCalendarInvites` | `cal.api.orgTeamEventTypes.updateCalendarInvites` | `write` | Update organization team event-type calendar-invite templates. |
| `orgTeamEventTypeSequences.create` | `cal.api.orgTeamEventTypeSequences.create` | `write` | Create an event type sequence. |
| `orgTeamEventTypeSequences.delete` | `cal.api.orgTeamEventTypeSequences.delete` | `destructive` | Delete an event type sequence. |
| `orgTeamEventTypeSequences.get` | `cal.api.orgTeamEventTypeSequences.get` | `read` | Get an event type sequence. |
| `orgTeamEventTypeSequences.list` | `cal.api.orgTeamEventTypeSequences.list` | `read` | List event type sequences. |
| `orgTeamEventTypeSequences.update` | `cal.api.orgTeamEventTypeSequences.update` | `write` | Update an event type sequence. |
| `orgTeamMemberships.create` | `cal.api.orgTeamMemberships.create` | `destructive` | Create a membership. |
| `orgTeamMemberships.delete` | `cal.api.orgTeamMemberships.delete` | `destructive` | Delete a membership. |
| `orgTeamMemberships.get` | `cal.api.orgTeamMemberships.get` | `read` | Get a membership. |
| `orgTeamMemberships.list` | `cal.api.orgTeamMemberships.list` | `read` | Get all memberships. |
| `orgTeamMemberships.update` | `cal.api.orgTeamMemberships.update` | `write` | Update a membership. |
| `orgTeamRolePermissions.add` | `cal.api.orgTeamRolePermissions.add` | `write` | Add permissions to an organization team role (single or batch). |
| `orgTeamRolePermissions.list` | `cal.api.orgTeamRolePermissions.list` | `read` | List permissions for an organization team role. |
| `orgTeamRolePermissions.remove` | `cal.api.orgTeamRolePermissions.remove` | `destructive` | Remove a permission from an organization team role. |
| `orgTeamRolePermissions.removeMany` | `cal.api.orgTeamRolePermissions.removeMany` | `destructive` | Remove multiple permissions from an organization team role. |
| `orgTeamRolePermissions.replace` | `cal.api.orgTeamRolePermissions.replace` | `write` | Replace all permissions for an organization team role. |
| `orgTeamRoles.create` | `cal.api.orgTeamRoles.create` | `write` | Create a new organization team role. |
| `orgTeamRoles.delete` | `cal.api.orgTeamRoles.delete` | `destructive` | Delete an organization team role. |
| `orgTeamRoles.get` | `cal.api.orgTeamRoles.get` | `read` | Get a specific organization team role. |
| `orgTeamRoles.list` | `cal.api.orgTeamRoles.list` | `read` | Get all organization team roles. |
| `orgTeamRoles.update` | `cal.api.orgTeamRoles.update` | `write` | Update an organization team role. |
| `orgTeamRoutingFormResponses.createAndListSlots` | `cal.api.orgTeamRoutingFormResponses.createAndListSlots` | `write` | Create routing form response and get available slots. |
| `orgTeamRoutingFormResponses.list` | `cal.api.orgTeamRoutingFormResponses.list` | `read` | Get organization team routing form responses. |
| `orgTeamRoutingFormResponses.update` | `cal.api.orgTeamRoutingFormResponses.update` | `write` | Update routing form response. |
| `orgTeamRoutingForms.create` | `cal.api.orgTeamRoutingForms.create` | `write` | Create team routing form. |
| `orgTeamRoutingForms.get` | `cal.api.orgTeamRoutingForms.get` | `read` | Get team routing form. |
| `orgTeamRoutingForms.getHistory` | `cal.api.orgTeamRoutingForms.getHistory` | `read` | Get team routing form history. |
| `orgTeamRoutingForms.list` | `cal.api.orgTeamRoutingForms.list` | `read` | Get team routing forms. |
| `orgTeamRoutingForms.updateFields` | `cal.api.orgTeamRoutingForms.updateFields` | `write` | Edit team routing form fields. |
| `orgTeamRoutingForms.updateRoutes` | `cal.api.orgTeamRoutingForms.updateRoutes` | `write` | Edit team routing form routes. |
| `orgTeams.create` | `cal.api.orgTeams.create` | `write` | Create a team. |
| `orgTeams.createInviteLink` | `cal.api.orgTeams.createInviteLink` | `destructive` | Create team invite link. |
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
| `orgTeamVerifiedResources.requestEmailCode` | `cal.api.orgTeamVerifiedResources.requestEmailCode` | `destructive` | Request email verification code. |
| `orgTeamVerifiedResources.requestPhoneCode` | `cal.api.orgTeamVerifiedResources.requestPhoneCode` | `destructive` | Request phone number verification code. |
| `orgTeamVerifiedResources.verifyEmail` | `cal.api.orgTeamVerifiedResources.verifyEmail` | `write` | Verify an email for an org team. |
| `orgTeamVerifiedResources.verifyPhone` | `cal.api.orgTeamVerifiedResources.verifyPhone` | `write` | Verify a phone number for an org team. |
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
| `orgUserConferencing.list` | `cal.api.orgUserConferencing.list` | `read` | List conferencing apps of an organization user. |
| `orgUserConferencing.setDefault` | `cal.api.orgUserConferencing.setDefault` | `write` | Set the default conferencing app for an organization user. |
| `orgUserOutOfOffice.create` | `cal.api.orgUserOutOfOffice.create` | `write` | Create an out-of-office entry for a user. |
| `orgUserOutOfOffice.delete` | `cal.api.orgUserOutOfOffice.delete` | `destructive` | Delete an out-of-office entry for a user. |
| `orgUserOutOfOffice.list` | `cal.api.orgUserOutOfOffice.list` | `read` | Get all out-of-office entries for a user. |
| `orgUserOutOfOffice.listAll` | `cal.api.orgUserOutOfOffice.listAll` | `read` | Get all out-of-office entries for organization users. |
| `orgUserOutOfOffice.update` | `cal.api.orgUserOutOfOffice.update` | `write` | Update an out-of-office entry for a user. |
| `orgUsers.create` | `cal.api.orgUsers.create` | `destructive` | Add a user to the organization and email an invitation when approval is required. |
| `orgUsers.delete` | `cal.api.orgUsers.delete` | `destructive` | Delete a user. |
| `orgUsers.list` | `cal.api.orgUsers.list` | `read` | Get all users. |
| `orgUsers.update` | `cal.api.orgUsers.update` | `write` | Update a user. |
| `orgUserSchedules.create` | `cal.api.orgUserSchedules.create` | `write` | Create a schedule. |
| `orgUserSchedules.delete` | `cal.api.orgUserSchedules.delete` | `destructive` | Delete a schedule. |
| `orgUserSchedules.get` | `cal.api.orgUserSchedules.get` | `read` | Get a schedule. |
| `orgUserSchedules.list` | `cal.api.orgUserSchedules.list` | `read` | Get all schedules. |
| `orgUserSchedules.update` | `cal.api.orgUserSchedules.update` | `write` | Update a schedule. |
| `orgWebhooks.create` | `cal.api.orgWebhooks.create` | `write` | Create a webhook. |
| `orgWebhooks.delete` | `cal.api.orgWebhooks.delete` | `destructive` | Delete a webhook. |
| `orgWebhooks.get` | `cal.api.orgWebhooks.get` | `read` | Get a webhook. |
| `orgWebhooks.list` | `cal.api.orgWebhooks.list` | `read` | Get all webhooks. |
| `orgWebhooks.update` | `cal.api.orgWebhooks.update` | `write` | Update a webhook. |
| `outOfOffice.create` | `cal.api.outOfOffice.create` | `write` | Create an out-of-office entry for the authenticated user. |
| `outOfOffice.delete` | `cal.api.outOfOffice.delete` | `destructive` | Delete an out-of-office entry for the authenticated user. |
| `outOfOffice.list` | `cal.api.outOfOffice.list` | `read` | Get all out-of-office entries for the authenticated user. |
| `outOfOffice.update` | `cal.api.outOfOffice.update` | `write` | Update an out-of-office entry for the authenticated user. |
| `routingForms.calculateSlots` | `cal.api.routingForms.calculateSlots` | `read` | Calculate slots based on routing form response. |
| `schedules.create` | `cal.api.schedules.create` | `write` | Create a schedule. |
| `schedules.delete` | `cal.api.schedules.delete` | `destructive` | Delete a schedule. |
| `schedules.get` | `cal.api.schedules.get` | `read` | Get a schedule. |
| `schedules.getDefault` | `cal.api.schedules.getDefault` | `read` | Get default schedule. |
| `schedules.list` | `cal.api.schedules.list` | `read` | Get all schedules. |
| `schedules.update` | `cal.api.schedules.update` | `write` | Update a schedule. |
| `selectedCalendars.create` | `cal.api.selectedCalendars.create` | `write` | Add a selected calendar. |
| `selectedCalendars.delete` | `cal.api.selectedCalendars.delete` | `destructive` | Delete a selected calendar. |
| `slots.deleteReservation` | `cal.api.slots.deleteReservation` | `destructive` | Delete a reserved slot. |
| `slots.getReservation` | `cal.api.slots.getReservation` | `read` | Get reserved slot. |
| `slots.list` | `cal.api.slots.list` | `read` | Find available times for a scheduling link, event type or group of hosts. |
| `slots.reserve` | `cal.api.slots.reserve` | `write` | Reserve a slot. |
| `slots.updateReservation` | `cal.api.slots.updateReservation` | `write` | Update a reserved slot. |
| `stripe.checkConnection` | `cal.api.stripe.checkConnection` | `read` | Check Stripe connection. |
| `stripe.getConnectUrl` | `cal.api.stripe.getConnectUrl` | `read` | Get Stripe connect URL. |
| `teamBookingLimitPools.create` | `cal.api.teamBookingLimitPools.create` | `write` | Create a booking limit pool. |
| `teamBookingLimitPools.delete` | `cal.api.teamBookingLimitPools.delete` | `destructive` | Delete a booking limit pool. |
| `teamBookingLimitPools.list` | `cal.api.teamBookingLimitPools.list` | `read` | List booking limit pools. |
| `teamBookingLimitPools.listHosts` | `cal.api.teamBookingLimitPools.listHosts` | `read` | List a pool's hosts and their limits. |
| `teamBookingLimitPools.removeHost` | `cal.api.teamBookingLimitPools.removeHost` | `destructive` | Clear a host's limit for a pool. |
| `teamBookingLimitPools.replaceHost` | `cal.api.teamBookingLimitPools.replaceHost` | `write` | Replace a host's limit for a pool. |
| `teamBookingLimitPools.update` | `cal.api.teamBookingLimitPools.update` | `write` | Update a booking limit pool. |
| `teamBookingLimitPools.updateHost` | `cal.api.teamBookingLimitPools.updateHost` | `write` | Set a host's limit for a pool. |
| `teamBookings.list` | `cal.api.teamBookings.list` | `read` | Get team bookings. |
| `teamEvents.create` | `cal.api.teamEvents.create` | `write` | Create a draft Cal Event owned by the team. |
| `teamEvents.list` | `cal.api.teamEvents.list` | `read` | List a team's Events. |
| `teamEventTypes.create` | `cal.api.teamEventTypes.create` | `write` | Create a team event type. |
| `teamEventTypes.createBookingField` | `cal.api.teamEventTypes.createBookingField` | `write` | Add custom team booking fields. |
| `teamEventTypes.createPhoneCall` | `cal.api.teamEventTypes.createPhoneCall` | `destructive` | Place an outbound call for a team event type. |
| `teamEventTypes.delete` | `cal.api.teamEventTypes.delete` | `destructive` | Delete a team event type. |
| `teamEventTypes.deleteBookingField` | `cal.api.teamEventTypes.deleteBookingField` | `destructive` | Delete a custom team booking field. |
| `teamEventTypes.get` | `cal.api.teamEventTypes.get` | `read` | Get a team event type. |
| `teamEventTypes.getCalendarInvites` | `cal.api.teamEventTypes.getCalendarInvites` | `read` | Get team event-type calendar-invite templates. |
| `teamEventTypes.list` | `cal.api.teamEventTypes.list` | `read` | List team event types. |
| `teamEventTypes.listBookingFields` | `cal.api.teamEventTypes.listBookingFields` | `read` | Get team booking fields. |
| `teamEventTypes.replaceBookingFields` | `cal.api.teamEventTypes.replaceBookingFields` | `write` | Replace team booking fields. |
| `teamEventTypes.update` | `cal.api.teamEventTypes.update` | `write` | Update a team event type. |
| `teamEventTypes.updateBookingFields` | `cal.api.teamEventTypes.updateBookingFields` | `write` | Update team booking fields. |
| `teamEventTypes.updateCalendarInvites` | `cal.api.teamEventTypes.updateCalendarInvites` | `write` | Update team event-type calendar-invite templates. |
| `teamEventTypeWebhooks.create` | `cal.api.teamEventTypeWebhooks.create` | `write` | Create a webhook for a team event type. |
| `teamEventTypeWebhooks.delete` | `cal.api.teamEventTypeWebhooks.delete` | `destructive` | Delete a webhook for a team event type. |
| `teamEventTypeWebhooks.deleteAll` | `cal.api.teamEventTypeWebhooks.deleteAll` | `destructive` | Delete all webhooks for a team event type. |
| `teamEventTypeWebhooks.get` | `cal.api.teamEventTypeWebhooks.get` | `read` | Get a webhook for a team event type. |
| `teamEventTypeWebhooks.list` | `cal.api.teamEventTypeWebhooks.list` | `read` | Get all webhooks for a team event type. |
| `teamEventTypeWebhooks.update` | `cal.api.teamEventTypeWebhooks.update` | `write` | Update a webhook for a team event type. |
| `teamMemberships.create` | `cal.api.teamMemberships.create` | `destructive` | Create a membership. |
| `teamMemberships.delete` | `cal.api.teamMemberships.delete` | `destructive` | Delete a membership. |
| `teamMemberships.get` | `cal.api.teamMemberships.get` | `read` | Get a membership. |
| `teamMemberships.list` | `cal.api.teamMemberships.list` | `read` | Get all memberships. |
| `teamMemberships.update` | `cal.api.teamMemberships.update` | `write` | Update membership. |
| `teamRoutingFormResponses.createAndListSlots` | `cal.api.teamRoutingFormResponses.createAndListSlots` | `write` | Create routing form response and get available slots. |
| `teams.createInviteLink` | `cal.api.teams.createInviteLink` | `destructive` | Create team invite link. |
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
| `teamVerifiedResources.requestEmailCode` | `cal.api.teamVerifiedResources.requestEmailCode` | `destructive` | Request email verification code. |
| `teamVerifiedResources.requestPhoneCode` | `cal.api.teamVerifiedResources.requestPhoneCode` | `destructive` | Request phone number verification code. |
| `teamVerifiedResources.verifyEmail` | `cal.api.teamVerifiedResources.verifyEmail` | `write` | Verify an email for a team. |
| `teamVerifiedResources.verifyPhone` | `cal.api.teamVerifiedResources.verifyPhone` | `write` | Verify a phone number for an org team. |
| `timezones.list` | `cal.api.timezones.list` | `read` | Get timezones. |
| `verifiedResources.getEmail` | `cal.api.verifiedResources.getEmail` | `read` | Get verified email by id. |
| `verifiedResources.getPhone` | `cal.api.verifiedResources.getPhone` | `read` | Get verified phone number by id. |
| `verifiedResources.listEmails` | `cal.api.verifiedResources.listEmails` | `read` | Get list of verified emails. |
| `verifiedResources.listPhones` | `cal.api.verifiedResources.listPhones` | `read` | Get list of verified phone numbers. |
| `verifiedResources.requestEmailCode` | `cal.api.verifiedResources.requestEmailCode` | `destructive` | Request email verification code. |
| `verifiedResources.requestPhoneCode` | `cal.api.verifiedResources.requestPhoneCode` | `destructive` | Request phone number verification code. |
| `verifiedResources.verifyEmail` | `cal.api.verifiedResources.verifyEmail` | `write` | Verify an email. |
| `verifiedResources.verifyPhone` | `cal.api.verifiedResources.verifyPhone` | `write` | Verify a phone number. |
| `webhooks.create` | `cal.api.webhooks.create` | `write` | Create a webhook. |
| `webhooks.delete` | `cal.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `cal.api.webhooks.get` | `read` | Get a webhook. |
| `webhooks.list` | `cal.api.webhooks.list` | `read` | Get all webhooks. |
| `webhooks.update` | `cal.api.webhooks.update` | `write` | Update a webhook. |
| `workflows.create` | `cal.api.workflows.create` | `write` | Create a workflow. |
| `workflows.delete` | `cal.api.workflows.delete` | `destructive` | Delete your workflow. |
| `workflows.get` | `cal.api.workflows.get` | `read` | Get your workflow. |
| `workflows.getConditionFields` | `cal.api.workflows.getConditionFields` | `read` | Get the fields a workflow's conditions can read. |
| `workflows.list` | `cal.api.workflows.list` | `read` | Get your workflows. |
| `workflows.update` | `cal.api.workflows.update` | `write` | Update your workflow. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 38 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cal

## License

Apache-2.0
