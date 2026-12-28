# @corsair-dev/cvent

Plan and run events in Cvent: events, attendees and check-in, contacts, sessions, speakers, discounts, orders, surveys, event emails, exhibitors, appointments, budgets, seating and travel.

## Install

```bash
pnpm add @corsair-dev/cvent
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getUsage` | `cvent.api.account.getUsage` | `read` | Get how many API calls the account used, by day. |
| `account.getUsageTier` | `cvent.api.account.getUsageTier` | `read` | Get the API plan of the account with its calls per day and per second. |
| `appointments.cancel` | `cvent.api.appointments.cancel` | `destructive` | Cancel an appointment. suppressNotifications decides whether the people in it are told. |
| `appointments.create` | `cvent.api.appointments.create` | `destructive` | Make an appointment at an event for hosts and attendees. suppressNotifications decides whether the people in it are told. |
| `appointments.get` | `cvent.api.appointments.get` | `read` | Get one appointment. |
| `appointments.list` | `cvent.api.appointments.list` | `read` | List appointments. |
| `appointments.listAttendees` | `cvent.api.appointments.listAttendees` | `read` | List who can have appointments. Hosts and attendees are given by an id from here. |
| `appointments.listAvailableTimes` | `cvent.api.appointments.listAvailableTimes` | `read` | List the open times for appointments of an event. |
| `appointments.listEvents` | `cvent.api.appointments.listEvents` | `read` | List the events that take appointments. The other calls need an id from here. |
| `appointments.listLocations` | `cvent.api.appointments.listLocations` | `read` | List the places for appointments of an event. |
| `appointments.listTypes` | `cvent.api.appointments.listTypes` | `read` | List the appointment types of an event. |
| `appointments.update` | `cvent.api.appointments.update` | `destructive` | Replace the details of an appointment: time, place, people. suppressNotifications decides whether the people in it are told. Send every value you want to keep, because the reference does not say what happens to the others. appointments.get shows them under other names: name is subject here, start is startTime, end is endTime, and the participants are hosts and attendees. |
| `attendees.add` | `cvent.api.attendees.add` | `destructive` | Add contacts to an event. The status Accepted registers them, No Response only puts them on the invitation list. sendEmail decides about the confirmation email. An invitation is not sent by this: use emails.send. A registration takes a place and can owe a fee. One call registers one person, or invites up to 100. The reply has one answer for each: a status of 400 or more means that this one failed. |
| `attendees.addActivity` | `cvent.api.attendees.addActivity` | `write` | Record an activity of an attendee from another system. Its name and fields have to exist: see attendees.listActivityTypes. |
| `attendees.get` | `cvent.api.attendees.get` | `read` | Get one attendee. |
| `attendees.getEngagement` | `cvent.api.attendees.getEngagement` | `read` | Get one engagement score. |
| `attendees.list` | `cvent.api.attendees.list` | `read` | List attendees with status, registration type and answers. Filter by event.id and status, such as Accepted. |
| `attendees.listActivities` | `cvent.api.attendees.listActivities` | `read` | List what attendees did: sessions, booths, appointments and activities from other systems. |
| `attendees.listActivityTypes` | `cvent.api.attendees.listActivityTypes` | `read` | List the kinds of activities from other systems, with their fields. |
| `attendees.listDurations` | `cvent.api.attendees.listDurations` | `read` | List how long attendees were at events and sessions. |
| `attendees.listEngagement` | `cvent.api.attendees.listEngagement` | `read` | List the engagement scores of attendees. |
| `attendees.listOptionalItems` | `cvent.api.attendees.listOptionalItems` | `read` | List the optional items an attendee chose. |
| `attendees.setEmailSubscription` | `cvent.api.attendees.setEmailSubscription` | `destructive` | Unsubscribe an attendee from the emails of an event, or subscribe them again. Subscribe somebody again only when they asked for it. |
| `attendees.setInternalAnswer` | `cvent.api.attendees.setInternalAnswer` | `write` | Answer an internal question about an attendee. Attendees do not see it. The values replace the earlier answer. |
| `attendees.update` | `cvent.api.attendees.update` | `destructive` | Change the registration of an attendee: status, admission item, registration type, answers. The status Cancelled cancels it. Cvent sends no email about a cancellation, so tell the person yourself. The reference says nothing about a refund: orders.listForEvent shows what was paid. For other changes sendEmail decides about the confirmation email. Send every value you want to keep, because the reference does not say what happens to the others. attendees.get shows them. |
| `budgets.createItem` | `cvent.api.budgets.createItem` | `write` | Add a budget item to an event. It is a plan: nothing is ordered or paid. |
| `budgets.listItems` | `cvent.api.budgets.listItems` | `read` | List the budget items of an event. |
| `budgets.listTotals` | `cvent.api.budgets.listTotals` | `read` | List the budget totals of an event. |
| `budgets.listVendors` | `cvent.api.budgets.listVendors` | `read` | List the vendors of the account. |
| `budgets.updateItem` | `cvent.api.budgets.updateItem` | `destructive` | Replace a budget item. Send every value you want to keep, because the reference does not say what happens to the others. budgets.listItems shows them. |
| `contactGroups.addContact` | `cvent.api.contactGroups.addContact` | `destructive` | Put a contact into a group. Look at its type with contactGroups.get first. In a block list (type BLACKLIST) the person cannot register for any of your events. In a distribution list they get its emails: do that only when they agreed. |
| `contactGroups.create` | `cvent.api.contactGroups.create` | `write` | Add an empty contact group. It is a standard group: for distribution lists, which people get emails through, use Cvent itself. |
| `contactGroups.delete` | `cvent.api.contactGroups.delete` | `destructive` | Delete a contact group. Its contacts stay. If it is a block list (type BLACKLIST), everybody in it can register for your events again. contactGroups.get shows the type. |
| `contactGroups.get` | `cvent.api.contactGroups.get` | `read` | Get one contact group. |
| `contactGroups.list` | `cvent.api.contactGroups.list` | `read` | List contact groups. |
| `contactGroups.listContacts` | `cvent.api.contactGroups.listContacts` | `read` | List the ids of the contacts in a group. |
| `contactGroups.removeContact` | `cvent.api.contactGroups.removeContact` | `destructive` | Take a contact out of a group. Out of a block list (type BLACKLIST), the person can register for your events again. Out of a distribution list, they no longer get its emails. contactGroups.get shows the type. |
| `contacts.addRelated` | `cvent.api.contacts.addRelated` | `write` | Relate two contacts to each other. |
| `contacts.create` | `cvent.api.contacts.create` | `write` | Add contacts to the address book. One with the same name and email as a contact there is refused, and nothing there changes. The reply has one answer for each: a status of 400 or more means that this one failed. |
| `contacts.delete` | `cvent.api.contacts.delete` | `destructive` | Delete a contact from the address book. Their registrations for events stay. |
| `contacts.get` | `cvent.api.contacts.get` | `read` | Get one contact. |
| `contacts.getHistory` | `cvent.api.contacts.getHistory` | `read` | List what changed on a contact, when and by whom. |
| `contacts.getObfuscationStatus` | `cvent.api.contacts.getObfuscationStatus` | `read` | See whether the data of a contact is unreadable yet. |
| `contacts.list` | `cvent.api.contacts.list` | `read` | List contacts of the address book, or find them by name, email or company. |
| `contacts.listRelated` | `cvent.api.contacts.listRelated` | `read` | List the ids of contacts related to one contact. |
| `contacts.listTypes` | `cvent.api.contacts.listTypes` | `read` | List the contact types of the account. |
| `contacts.merge` | `cvent.api.contacts.merge` | `destructive` | Merge one or two other contacts into this one. The others are gone afterwards, and their events and surveys belong to this one. Where several of them are in one event, invitations with the status No Response or Visited of the ones that are not kept are deleted. There is no call that splits them again. |
| `contacts.obfuscate` | `cvent.api.contacts.obfuscate` | `destructive` | Make all data of a contact unreadable for good, for a privacy request. The Cvent account team has to switch this on for the account first, otherwise Cvent answers 409. It runs in the background: see contacts.getObfuscationStatus. Nobody can bring the data back. |
| `contacts.removeRelated` | `cvent.api.contacts.removeRelated` | `write` | Remove the relation between two contacts. Both stay. |
| `contacts.setCustomField` | `cvent.api.contacts.setCustomField` | `write` | Answer one custom field of a contact. The values replace the earlier answer. |
| `contacts.setOptOut` | `cvent.api.contacts.setOptOut` | `destructive` | Set whether a contact is opted out of all Cvent emails of the account. Opt somebody in again only when they asked for it. |
| `contacts.update` | `cvent.api.contacts.update` | `write` | Change values of a contact. What you leave out stays, and null deletes a value. Registrations of this person show the new values, except in events that keep the contact as it was when they registered. For the email opt-out use contacts.setOptOut. |
| `customFields.get` | `cvent.api.customFields.get` | `read` | Get one custom field with its choices. |
| `customFields.list` | `cvent.api.customFields.list` | `read` | List custom fields of one kind, such as Contact, Event or Session. The filter has to name the category. |
| `discounts.create` | `cvent.api.discounts.create` | `destructive` | Add a discount to an event: a code people enter, or one by volume. active decides whether it counts at once, autoApply whether everybody gets it without a code, capacity.total how often it can be used. |
| `discounts.linkAgendaItem` | `cvent.api.discounts.linkAgendaItem` | `destructive` | Let a discount count for an admission item, session or other agenda item. |
| `discounts.list` | `cvent.api.discounts.list` | `read` | List the discounts of an event. |
| `discounts.listAgendaItems` | `cvent.api.discounts.listAgendaItems` | `read` | List what the discounts of an event count for. |
| `discounts.unlinkAgendaItem` | `cvent.api.discounts.unlinkAgendaItem` | `destructive` | Stop a discount from counting for an agenda item. |
| `discounts.update` | `cvent.api.discounts.update` | `destructive` | Replace a discount. Every value you leave out goes back to its default, so send all of them. discounts.list shows them, beside values that can only be read: leave out id, level, capacity.used, created, createdBy, lastModified and lastModifiedBy. A value with the method BY_AMOUNT is money, not percent. |
| `emails.getSendStatus` | `cvent.api.emails.getSendStatus` | `read` | See for each attendee whether an email went out. |
| `emails.list` | `cvent.api.emails.list` | `read` | List emails that were sent, with whether they were opened or clicked. |
| `emails.listBounces` | `cvent.api.emails.listBounces` | `read` | List emails that bounced. |
| `emails.listForEvent` | `cvent.api.emails.listForEvent` | `read` | List the emails set up for an event. emails.send needs the id of one. |
| `emails.send` | `cvent.api.emails.send` | `destructive` | Send an email of an event to attendees who are on its invitation list, at once. resendToPreviousRecipients decides about people who got it before. The reply is about the request: emails.getSendStatus shows whether each one went out. |
| `eventRoles.assign` | `cvent.api.eventRoles.assign` | `destructive` | Give a person a role in an event, and with it access. sendNotification decides whether they get an email. |
| `eventRoles.list` | `cvent.api.eventRoles.list` | `read` | List who has which role in events, such as planner or approver. |
| `eventRoles.unassign` | `cvent.api.eventRoles.unassign` | `destructive` | Take the role in an event away from a person, and with it the access. |
| `events.addUserGroup` | `cvent.api.events.addUserGroup` | `destructive` | Give a user group access to an event. |
| `events.checkIn` | `cvent.api.events.checkIn` | `write` | Check attendees in to an event, or record when they left. The reply has one answer for each: a status of 400 or more means that this one failed. |
| `events.copy` | `cvent.api.events.copy` | `write` | Copy an event as a new one, with the parts you choose. Cvent makes it in the background: ask events.getCopyStatus with the id of the reply. |
| `events.create` | `cvent.api.events.create` | `write` | Create an event. It is not open for registration yet. Cvent makes it in the background: ask events.getCreationStatus with the id of the reply for the event id. |
| `events.get` | `cvent.api.events.get` | `read` | Get one event with dates, venue, planners and status. |
| `events.getCopyStatus` | `cvent.api.events.getCopyStatus` | `read` | See whether a copy of an event is ready, and get its id. |
| `events.getCreationStatus` | `cvent.api.events.getCreationStatus` | `read` | See whether a new event is ready, and get its id. |
| `events.launchFeature` | `cvent.api.events.launchFeature` | `destructive` | Launch a feature of an event, so that the audience can use it: the website and registration go live. The reference contradicts itself about deleteTestData: by its name true deletes the test data, by its description true keeps it. Look in Cvent which test registrations are left. |
| `events.list` | `cvent.api.events.list` | `read` | List events, or find them by title, date, status, city or custom field. |
| `events.listAdmissionItems` | `cvent.api.events.listAdmissionItems` | `read` | List admission items, the tickets of events. attendees.add needs the id of one. Filter by event.id. |
| `events.listDonationItems` | `cvent.api.events.listDonationItems` | `read` | List the donation items of an event. |
| `events.listFeatures` | `cvent.api.events.listFeatures` | `read` | List the features of an event, such as Website, Registration or OnArrival, with which are on. |
| `events.listFeeItems` | `cvent.api.events.listFeeItems` | `read` | List the fees of an event with their amounts. |
| `events.listInvitationLists` | `cvent.api.events.listInvitationLists` | `read` | List the invitation lists of an event. |
| `events.listMembershipItems` | `cvent.api.events.listMembershipItems` | `read` | List the membership items of an event. |
| `events.listPlanningDocuments` | `cvent.api.events.listPlanningDocuments` | `read` | List the planning documents of an event. |
| `events.listQuantityItems` | `cvent.api.events.listQuantityItems` | `read` | List the quantity items of an event, things people order by number. |
| `events.listQuestionChoices` | `cvent.api.events.listQuestionChoices` | `read` | List the choices of one registration question. |
| `events.listQuestions` | `cvent.api.events.listQuestions` | `read` | List the registration questions of events. Filter by event.id. |
| `events.listRegistrationPaths` | `cvent.api.events.listRegistrationPaths` | `read` | List the registration paths of an event. |
| `events.listRegistrationTypes` | `cvent.api.events.listRegistrationTypes` | `read` | List the registration types of an event, such as Member or Press. |
| `events.listTaxes` | `cvent.api.events.listTaxes` | `read` | List the taxes of an event. |
| `events.listUserGroups` | `cvent.api.events.listUserGroups` | `read` | List the user groups that can see and manage an event. |
| `events.listVoucherAttendees` | `cvent.api.events.listVoucherAttendees` | `read` | List who used one voucher. |
| `events.listVouchers` | `cvent.api.events.listVouchers` | `read` | List the vouchers of an event with their use. |
| `events.listWeblinks` | `cvent.api.events.listWeblinks` | `read` | List the public web pages of an event with their addresses. |
| `events.removeUserGroup` | `cvent.api.events.removeUserGroup` | `destructive` | Take the access to an event away from a user group. |
| `events.setCustomField` | `cvent.api.events.setCustomField` | `write` | Answer one custom field of an event. The values replace the earlier answer. |
| `events.setFeature` | `cvent.api.events.setFeature` | `destructive` | Switch a feature of an event on or off, such as Registration or Website. Switched off, attendees can no longer use it. It can also change what the event costs you. Prices, payment methods and the account that payments go to cannot be changed here: do that in Cvent, and look at them there after you switch Registration. |
| `events.undoCheckIn` | `cvent.api.events.undoCheckIn` | `destructive` | Delete the check-in of an attendee, with its times. |
| `events.update` | `cvent.api.events.update` | `destructive` | Replace the details of an event: title, dates, capacity, venue, planners. On a live event visitors see it at once. Send every value you want to keep, because the reference does not say what happens to the others. events.get shows them. |
| `events.updateRegistrationType` | `cvent.api.events.updateRegistrationType` | `destructive` | Open or close a registration type for registration, with dates and capacity. It counts at once. Send every value you want to keep, because the reference does not say what happens to the others. |
| `exhibitors.addAdmin` | `cvent.api.exhibitors.addAdmin` | `destructive` | Let a person manage an exhibitor of an event. It gives them access to the exhibitor portal. |
| `exhibitors.addBoothStaff` | `cvent.api.exhibitors.addBoothStaff` | `write` | Make a registered attendee booth staff of an exhibitor. |
| `exhibitors.assignCategory` | `cvent.api.exhibitors.assignCategory` | `write` | Put an exhibitor into a category. |
| `exhibitors.create` | `cvent.api.exhibitors.create` | `write` | Add an exhibitor to an event, hidden from visitors. exhibitors.update shows them with hidden false. |
| `exhibitors.delete` | `cvent.api.exhibitors.delete` | `destructive` | Delete an exhibitor. Cvent refuses it for sponsors, featured ones, and those with a task, registration or LeadCapture license. |
| `exhibitors.get` | `cvent.api.exhibitors.get` | `read` | Get one exhibitor. |
| `exhibitors.list` | `cvent.api.exhibitors.list` | `read` | List the exhibitors and sponsors of an event. |
| `exhibitors.listAdmins` | `cvent.api.exhibitors.listAdmins` | `read` | List the people who manage an exhibitor. |
| `exhibitors.listAnswers` | `cvent.api.exhibitors.listAnswers` | `read` | List the answers of an exhibitor. |
| `exhibitors.listBoothStaff` | `cvent.api.exhibitors.listBoothStaff` | `read` | List the booth staff of an exhibitor. |
| `exhibitors.listCategories` | `cvent.api.exhibitors.listCategories` | `read` | List the exhibitor categories of an event. |
| `exhibitors.listLeads` | `cvent.api.exhibitors.listLeads` | `read` | List the leads exhibitors collected. |
| `exhibitors.listQuestions` | `cvent.api.exhibitors.listQuestions` | `read` | List what an event asks its exhibitors. |
| `exhibitors.listSponsorshipLevels` | `cvent.api.exhibitors.listSponsorshipLevels` | `read` | List the sponsorship levels of an event. |
| `exhibitors.removeBoothStaff` | `cvent.api.exhibitors.removeBoothStaff` | `write` | Take a person off the booth staff of an exhibitor. Their registration stays. |
| `exhibitors.removeCategory` | `cvent.api.exhibitors.removeCategory` | `write` | Take an exhibitor out of a category. |
| `exhibitors.update` | `cvent.api.exhibitors.update` | `destructive` | Replace the details of an exhibitor. hidden, featured and eventSponsor decide what visitors see. Send every value you want to keep, because the reference does not say what happens to the others. exhibitors.get shows them. |
| `meetingRequests.get` | `cvent.api.meetingRequests.get` | `read` | Get one meeting request with its answers. |
| `meetingRequests.list` | `cvent.api.meetingRequests.list` | `read` | List the requests that came in through one form. |
| `meetingRequests.listForms` | `cvent.api.meetingRequests.listForms` | `read` | List the forms people use to ask for a meeting or event. |
| `orders.get` | `cvent.api.orders.get` | `read` | Get one order. |
| `orders.list` | `cvent.api.orders.list` | `read` | List the orders of the whole account. |
| `orders.listForEvent` | `cvent.api.orders.listForEvent` | `read` | List the orders of an event with what is owed and paid. |
| `orders.listItems` | `cvent.api.orders.listItems` | `read` | List what is in one order. |
| `orders.listItemsForEvent` | `cvent.api.orders.listItemsForEvent` | `read` | List what was ordered in an event. |
| `orders.updateQuantityItem` | `cvent.api.orders.updateQuantityItem` | `destructive` | Change how many of a quantity item an attendee has ordered. It changes what they owe. sendEmail decides whether they are told. |
| `seating.list` | `cvent.api.seating.list` | `read` | List the seating plans of an event. |
| `seating.listAssignments` | `cvent.api.seating.listAssignments` | `read` | List who sits where in an event. |
| `seating.listTables` | `cvent.api.seating.listTables` | `read` | List the tables of a seating plan. |
| `segments.addAttendee` | `cvent.api.segments.addAttendee` | `destructive` | Put an attendee into an audience segment. It can change what they see of the event. |
| `segments.create` | `cvent.api.segments.create` | `write` | Add an empty audience segment to an event. |
| `segments.delete` | `cvent.api.segments.delete` | `destructive` | Delete an audience segment. The reference does not say what happens to content that is only for it, so look at that first. |
| `segments.get` | `cvent.api.segments.get` | `read` | Get one audience segment. |
| `segments.list` | `cvent.api.segments.list` | `read` | List the audience segments of an event. The filter has to name event.id. |
| `segments.listAttendees` | `cvent.api.segments.listAttendees` | `read` | List the attendees in an audience segment. |
| `segments.removeAttendee` | `cvent.api.segments.removeAttendee` | `destructive` | Take an attendee out of an audience segment. It can change what they see of the event. |
| `segments.update` | `cvent.api.segments.update` | `write` | Rename an audience segment, or change its description. Without a description the one there can be lost. |
| `sessions.addLocation` | `cvent.api.sessions.addLocation` | `write` | Add a room or place for sessions to an event. |
| `sessions.assignSpeaker` | `cvent.api.sessions.assignSpeaker` | `write` | Put a speaker on a session. On a live event the agenda shows it. |
| `sessions.checkIn` | `cvent.api.sessions.checkIn` | `write` | Check attendees in to a session. The reply has one answer for each: a status of 400 or more means that this one failed. |
| `sessions.create` | `cvent.api.sessions.create` | `destructive` | Add a session to an event. displayOnAgenda and openForRegistration decide whether visitors of a live event see it and can sign up at once. |
| `sessions.createCategory` | `cvent.api.sessions.createCategory` | `write` | Add a session category. |
| `sessions.delete` | `cvent.api.sessions.delete` | `destructive` | Delete a session for good. To call it off and keep it, set the status Cancelled with sessions.update. |
| `sessions.get` | `cvent.api.sessions.get` | `read` | Get one session. |
| `sessions.list` | `cvent.api.sessions.list` | `read` | List sessions, or find them by title, time or category. Filter by event.id. |
| `sessions.listAttendance` | `cvent.api.sessions.listAttendance` | `read` | List who was in sessions, with times. Filter by session.id or event.id. |
| `sessions.listCategories` | `cvent.api.sessions.listCategories` | `read` | List session categories. |
| `sessions.listDocuments` | `cvent.api.sessions.listDocuments` | `read` | List the documents of a session. |
| `sessions.listLocations` | `cvent.api.sessions.listLocations` | `read` | List the rooms and places of an event for sessions. |
| `sessions.listRegistrants` | `cvent.api.sessions.listRegistrants` | `read` | List who is registered for sessions. Filter by session.id or event.id. |
| `sessions.listSpeakers` | `cvent.api.sessions.listSpeakers` | `read` | List the speakers of a session. |
| `sessions.registerAttendee` | `cvent.api.sessions.registerAttendee` | `destructive` | Register an attendee for a session. Cvent only takes the request: look at sessions.listRegistrants a little later. The registration path of the event needs the widget for changing registrations. |
| `sessions.removeSpeaker` | `cvent.api.sessions.removeSpeaker` | `write` | Take a speaker off a session. The speaker stays in the event. |
| `sessions.setCustomField` | `cvent.api.sessions.setCustomField` | `write` | Answer one custom field of a session. The values replace the earlier answer. |
| `sessions.undoCheckIn` | `cvent.api.sessions.undoCheckIn` | `destructive` | Delete the attendance of an attendee in a session, with its times. |
| `sessions.unregisterAttendee` | `cvent.api.sessions.unregisterAttendee` | `destructive` | Take an attendee off a session. The place can go to somebody else. The registration path of the event needs the widget for changing registrations. |
| `sessions.update` | `cvent.api.sessions.update` | `destructive` | Replace the details of a session: time, place, capacity, status. People who signed up see it at once, and the status Cancelled calls it off. What you leave out stays, because the plugin reads the session first and sends it back whole. null empties a value. A change that somebody else makes in the same moment can be lost. |
| `sessions.updateCheckIn` | `cvent.api.sessions.updateCheckIn` | `write` | Record when attendees left a session, or how long they stayed. The reply has one answer for each: a status of 400 or more means that this one failed. |
| `speakers.create` | `cvent.api.speakers.create` | `write` | Add a speaker to an event, hidden from visitors. speakers.update shows them with visibility true. |
| `speakers.delete` | `cvent.api.speakers.delete` | `destructive` | Delete a speaker for good. |
| `speakers.list` | `cvent.api.speakers.list` | `read` | List speakers. Filter by event.id, or by id for a single one. |
| `speakers.listCategories` | `cvent.api.speakers.listCategories` | `read` | List speaker categories. |
| `speakers.listSessions` | `cvent.api.speakers.listSessions` | `read` | List the sessions of a speaker. |
| `speakers.update` | `cvent.api.speakers.update` | `destructive` | Replace the details of a speaker. visibility decides whether visitors see them. Send every value you want to keep, because the reference does not say what happens to the others. speakers.list shows them. |
| `surveys.list` | `cvent.api.surveys.list` | `read` | List surveys of all kinds. |
| `surveys.listEmailTemplates` | `cvent.api.surveys.listEmailTemplates` | `read` | List the emails of a standalone survey. |
| `surveys.listEventQuestions` | `cvent.api.surveys.listEventQuestions` | `read` | List the questions of an event survey. |
| `surveys.listEventRespondents` | `cvent.api.surveys.listEventRespondents` | `read` | List who answered an event survey, and how far they are. |
| `surveys.listEventResponses` | `cvent.api.surveys.listEventResponses` | `read` | List the answers to an event survey. |
| `surveys.listForEvent` | `cvent.api.surveys.listForEvent` | `read` | List the surveys of an event. |
| `surveys.listStandalone` | `cvent.api.surveys.listStandalone` | `read` | List the surveys that belong to no event. |
| `surveys.listStandaloneQuestions` | `cvent.api.surveys.listStandaloneQuestions` | `read` | List the questions of a standalone survey. |
| `surveys.listStandaloneRespondents` | `cvent.api.surveys.listStandaloneRespondents` | `read` | List who answered a standalone survey. |
| `surveys.listStandaloneResponses` | `cvent.api.surveys.listStandaloneResponses` | `read` | List the answers to standalone surveys. Filter by survey.id. |
| `surveys.sendEmail` | `cvent.api.surveys.sendEmail` | `destructive` | Send an email of a standalone survey to one respondent, at once. |
| `transactions.get` | `cvent.api.transactions.get` | `read` | Get one payment or refund. |
| `transactions.list` | `cvent.api.transactions.list` | `read` | List the payments and refunds of the whole account. |
| `transactions.listForEvent` | `cvent.api.transactions.listForEvent` | `read` | List the payments and refunds of an event. |
| `transactions.listItemsForEvent` | `cvent.api.transactions.listItemsForEvent` | `read` | List what the payments and refunds of an event were for. |
| `transactions.recordOffline` | `cvent.api.transactions.recordOffline` | `destructive` | Record a payment or refund that took place outside Cvent. No card is charged and no money is sent. With partialPayment false it covers the whole remaining amount of the order, with true the amount you give. There is no call that takes it back. |
| `travel.listAirRequests` | `cvent.api.travel.listAirRequests` | `read` | List the flights attendees asked for. |
| `travel.listFlights` | `cvent.api.travel.listFlights` | `read` | List the flights that were booked for attendees. |
| `travel.listHotelRequests` | `cvent.api.travel.listHotelRequests` | `read` | List the hotel rooms attendees asked for. |

## Auth

A Cvent administrator sets this up. In Cvent, open Admin, then REST API, create a workspace, choose its scopes and invite yourself as a developer. In the Cvent developer portal, open Applications, create a Machine to machine application in that workspace, give it the scopes for what you want to use, and copy its client ID and client secret. Choose at most 50 scopes: Cvent refuses every call of an application with more. The overview has a ready list for each job. Set the region to europe if your account is in the European data center.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cvent

## License

Apache-2.0
