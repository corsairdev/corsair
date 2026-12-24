# @corsair-dev/teamup

Run a fitness studio in TeamUp: classes, bookings, customers, memberships, waivers, shop, messages, leads and reports.

## Install

```bash
pnpm add @corsair-dev/teamup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `advisor.getConfig` | `teamup.api.advisor.getConfig` | `read` | Read what the business told the TeamUp advisor about itself. |
| `advisor.getReport` | `teamup.api.advisor.getReport` | `read` | Read a report the advisor wrote. |
| `advisor.listReports` | `teamup.api.advisor.listReports` | `read` | List the reports the advisor wrote. |
| `advisor.updateConfig` | `teamup.api.advisor.updateConfig` | `write` | Edit what the advisor knows about the business: type, customers and goal. |
| `attendances.get` | `teamup.api.attendances.get` | `read` | Read one class booking. |
| `attendances.list` | `teamup.api.attendances.list` | `read` | List class bookings. |
| `availabilityOfferings.list` | `teamup.api.availabilityOfferings.list` | `read` | List links between schedules and services. |
| `availabilityOfferings.update` | `teamup.api.availabilityOfferings.update` | `destructive` | Set which services each availability schedule offers. Customers see the change when they book. |
| `availabilitySchedules.create` | `teamup.api.availabilitySchedules.create` | `write` | Add an availability schedule. |
| `availabilitySchedules.delete` | `teamup.api.availabilitySchedules.delete` | `destructive` | Delete an availability schedule. |
| `availabilitySchedules.deleteOverrides` | `teamup.api.availabilitySchedules.deleteOverrides` | `destructive` | Delete the special hours of an availability schedule. |
| `availabilitySchedules.get` | `teamup.api.availabilitySchedules.get` | `read` | Read one availability schedule. |
| `availabilitySchedules.list` | `teamup.api.availabilitySchedules.list` | `read` | List availability schedules. |
| `availabilitySchedules.listOverrides` | `teamup.api.availabilitySchedules.listOverrides` | `read` | List the dates when an availability schedule has other hours. |
| `availabilitySchedules.removeOffering` | `teamup.api.availabilitySchedules.removeOffering` | `destructive` | Stop offering a service in an availability schedule. |
| `availabilitySchedules.setOverrides` | `teamup.api.availabilitySchedules.setOverrides` | `write` | Set other hours for some dates of an availability schedule. |
| `availabilitySchedules.update` | `teamup.api.availabilitySchedules.update` | `write` | Change an availability schedule. |
| `bookings.checkOptions` | `teamup.api.bookings.checkOptions` | `read` | Find out how a customer can book or buy something: with a membership, by paying, or not at all. |
| `broadcasts.create` | `teamup.api.broadcasts.create` | `write` | Save a text or email to many customers without sending it. Check who gets it with broadcasts.previewRecipients, then use broadcasts.send. |
| `broadcasts.createAndSend` | `teamup.api.broadcasts.createAndSend` | `destructive` | Send a text or email to many customers right away. |
| `broadcasts.get` | `teamup.api.broadcasts.get` | `read` | Read one message to many customers, with whether it was sent. |
| `broadcasts.getEmailQuota` | `teamup.api.broadcasts.getEmailQuota` | `read` | Read how many emails the business can still send this billing period. |
| `broadcasts.previewRecipients` | `teamup.api.broadcasts.previewRecipients` | `read` | Count who would get a message, by channel. Nothing is sent. |
| `broadcasts.send` | `teamup.api.broadcasts.send` | `destructive` | Send a message to its customers by email, text or push. It cannot be taken back. Check who gets it with broadcasts.previewRecipients. |
| `broadcasts.sendTest` | `teamup.api.broadcasts.sendTest` | `write` | Send a test of a message to your own email address. |
| `broadcasts.update` | `teamup.api.broadcasts.update` | `write` | Edit a message to many customers before it is sent. |
| `bulkActions.get` | `teamup.api.bulkActions.get` | `read` | Read the progress of a job on many records. |
| `bulkActions.listResults` | `teamup.api.bulkActions.listResults` | `read` | List what a job on many records did to each one. |
| `businesses.get` | `teamup.api.businesses.get` | `read` | Read one business. |
| `businesses.getAccountStatus` | `teamup.api.businesses.getAccountStatus` | `read` | Read whether a business account is active. |
| `businesses.getBookingSettings` | `teamup.api.businesses.getBookingSettings` | `read` | Read the booking settings of a business. |
| `businesses.getEmailSettings` | `teamup.api.businesses.getEmailSettings` | `read` | Read the email settings of a business. |
| `businesses.getEntitlements` | `teamup.api.businesses.getEntitlements` | `read` | Read which paid TeamUp features a business has. |
| `businesses.getReferralSettings` | `teamup.api.businesses.getReferralSettings` | `read` | Read the rewards for customers who bring a friend. |
| `businesses.getSubscription` | `teamup.api.businesses.getSubscription` | `read` | Read the TeamUp billing period of a business. |
| `businesses.getTheme` | `teamup.api.businesses.getTheme` | `read` | Read the logo and colors of a business. |
| `businesses.getTrialStatus` | `teamup.api.businesses.getTrialStatus` | `read` | Read whether a business is on a free trial. |
| `businesses.list` | `teamup.api.businesses.list` | `read` | List businesses the connection can use. |
| `businesses.updateTheme` | `teamup.api.businesses.updateTheme` | `write` | Change the logo on the home screen of the customer app. |
| `calendarAccounts.delete` | `teamup.api.calendarAccounts.delete` | `destructive` | Delete a linked calendar account. TeamUp stops syncing with it. |
| `calendarAccounts.get` | `teamup.api.calendarAccounts.get` | `read` | Read one linked calendar account. |
| `calendarAccounts.getCalendar` | `teamup.api.calendarAccounts.getCalendar` | `read` | Read one calendar of a linked account. |
| `calendarAccounts.list` | `teamup.api.calendarAccounts.list` | `read` | List linked calendar accounts. |
| `calendarAccounts.listCalendars` | `teamup.api.calendarAccounts.listCalendars` | `read` | List the calendars of a linked account. |
| `calendarAccounts.listEvents` | `teamup.api.calendarAccounts.listEvents` | `read` | List events in the linked calendars. |
| `calendarSync.create` | `teamup.api.calendarSync.create` | `write` | Add a calendar sync setting. |
| `calendarSync.delete` | `teamup.api.calendarSync.delete` | `destructive` | Delete a calendar sync setting. |
| `calendarSync.get` | `teamup.api.calendarSync.get` | `read` | Read one calendar sync setting. |
| `calendarSync.list` | `teamup.api.calendarSync.list` | `read` | List calendar sync settings. |
| `calendarSync.update` | `teamup.api.calendarSync.update` | `write` | Change a calendar sync setting. |
| `checkins.create` | `teamup.api.checkins.create` | `destructive` | Check a customer in at a venue. This can use up a visit of their membership. |
| `checkins.getSettings` | `teamup.api.checkins.getSettings` | `read` | Read the check-in settings. |
| `checkins.updateSettings` | `teamup.api.checkins.updateSettings` | `destructive` | Turn check-in on or off, or change how it counts visits. |
| `checkouts.addItem` | `teamup.api.checkouts.addItem` | `write` | Add a membership, class, product or gift card to a checkout. Nothing is charged yet. |
| `checkouts.create` | `teamup.api.checkouts.create` | `write` | Add a checkout. |
| `checkouts.delete` | `teamup.api.checkouts.delete` | `destructive` | Delete a checkout. |
| `checkouts.get` | `teamup.api.checkouts.get` | `read` | Read one checkout. |
| `checkouts.getItem` | `teamup.api.checkouts.getItem` | `read` | Read one item of a checkout. |
| `checkouts.list` | `teamup.api.checkouts.list` | `read` | List checkouts. |
| `checkouts.previewDiscount` | `teamup.api.checkouts.previewDiscount` | `read` | Work out what a discount code does to the price of an item. Nothing is saved. |
| `checkouts.removeItem` | `teamup.api.checkouts.removeItem` | `write` | Remove an item from a checkout. |
| `checkouts.setItemPrice` | `teamup.api.checkouts.setItemPrice` | `destructive` | Give an item of a checkout another price than its normal one. |
| `checkouts.setItemQuantity` | `teamup.api.checkouts.setItemQuantity` | `write` | Change how many of an item are in a checkout. |
| `classReminders.create` | `teamup.api.classReminders.create` | `destructive` | Add a push reminder that customers get before a class. A business can have five. |
| `classReminders.delete` | `teamup.api.classReminders.delete` | `destructive` | Delete a push reminder. |
| `classReminders.get` | `teamup.api.classReminders.get` | `read` | Read one push reminder. |
| `classReminders.list` | `teamup.api.classReminders.list` | `read` | List the push reminders before a class. |
| `classReminders.update` | `teamup.api.classReminders.update` | `destructive` | Change when customers get a push reminder before a class. |
| `closures.create` | `teamup.api.closures.create` | `destructive` | Close the business on some dates. This cancels what is booked on them. |
| `closures.delete` | `teamup.api.closures.delete` | `destructive` | Delete a closure. |
| `closures.list` | `teamup.api.closures.list` | `read` | List days the business is closed. |
| `content.get` | `teamup.api.content.get` | `read` | Read one on-demand video. |
| `content.list` | `teamup.api.content.list` | `read` | List on-demand videos. |
| `contentCollections.get` | `teamup.api.contentCollections.get` | `read` | Read one video collection. |
| `contentCollections.list` | `teamup.api.contentCollections.list` | `read` | List video collections. |
| `contentFilters.list` | `teamup.api.contentFilters.list` | `read` | List video filters. |
| `courses.get` | `teamup.api.courses.get` | `read` | Read one course. |
| `courses.getBookingState` | `teamup.api.courses.getBookingState` | `read` | Read which family members are booked on a course, and in which sessions. |
| `courses.list` | `teamup.api.courses.list` | `read` | List courses. |
| `courseSeries.get` | `teamup.api.courseSeries.get` | `read` | Read one course series. |
| `courseSeries.list` | `teamup.api.courseSeries.list` | `read` | List course series. |
| `courseSessions.get` | `teamup.api.courseSessions.get` | `read` | Read one course session. |
| `courseSessions.list` | `teamup.api.courseSessions.list` | `read` | List course sessions. |
| `crmSettings.get` | `teamup.api.crmSettings.get` | `read` | Read the rules for moving customers between statuses. |
| `crmSettings.update` | `teamup.api.crmSettings.update` | `destructive` | Change the rules for moving customers between statuses. |
| `customerFields.create` | `teamup.api.customerFields.create` | `write` | Add a customer field. |
| `customerFields.delete` | `teamup.api.customerFields.delete` | `destructive` | Delete a customer field. Its saved answers go too. |
| `customerFields.get` | `teamup.api.customerFields.get` | `read` | Read one customer field. |
| `customerFields.list` | `teamup.api.customerFields.list` | `read` | List customer fields. |
| `customerFields.update` | `teamup.api.customerFields.update` | `write` | Change a customer field. |
| `customerFieldValues.get` | `teamup.api.customerFieldValues.get` | `read` | Read one answer to a customer field. |
| `customerFieldValues.list` | `teamup.api.customerFieldValues.list` | `read` | List answers to customer fields. |
| `customerIssues.get` | `teamup.api.customerIssues.get` | `read` | Read one problem with a customer account. |
| `customerIssues.list` | `teamup.api.customerIssues.list` | `read` | List problems with customer accounts. |
| `customerMemberships.cancel` | `teamup.api.customerMemberships.cancel` | `destructive` | Cancel the membership of a customer, by its terms or on a date you give. |
| `customerMemberships.create` | `teamup.api.customerMemberships.create` | `destructive` | Add a membership a customer has. This works only for memberships that cost nothing. Sell others with checkouts.create. |
| `customerMemberships.extend` | `teamup.api.customerMemberships.extend` | `destructive` | Move the end date of memberships by some days. |
| `customerMemberships.get` | `teamup.api.customerMemberships.get` | `read` | Read one membership a customer has. |
| `customerMemberships.getUsage` | `teamup.api.customerMemberships.getUsage` | `read` | Read the limits of a membership and how much is left. |
| `customerMemberships.list` | `teamup.api.customerMemberships.list` | `read` | List memberships customers have. |
| `customerMemberships.listPlanOptions` | `teamup.api.customerMemberships.listPlanOptions` | `read` | List the plans a membership can switch to, with the price difference. |
| `customerMemberships.listSharedWith` | `teamup.api.customerMemberships.listSharedWith` | `read` | List the customers who can use a membership. |
| `customerMemberships.pause` | `teamup.api.customerMemberships.pause` | `destructive` | Pause memberships from a date. This stops booking and can change payments. |
| `customerMemberships.share` | `teamup.api.customerMemberships.share` | `destructive` | Let other customers use a membership. |
| `customerMemberships.updatePauses` | `teamup.api.customerMemberships.updatePauses` | `destructive` | Change or end the pauses of memberships. |
| `customers.addChild` | `teamup.api.customers.addChild` | `write` | Add a child to the family of a customer. |
| `customers.create` | `teamup.api.customers.create` | `write` | Add a customer without telling them. Send the invitation later with customers.resendInvite. |
| `customers.createAndInvite` | `teamup.api.customers.createAndInvite` | `destructive` | Add a customer and email them an invitation to set up their account. |
| `customers.deleteMany` | `teamup.api.customers.deleteMany` | `destructive` | Delete every customer that matches a filter, such as a list of ids. The options also cancel their memberships and pending payments. Check the filter with customers.list first. |
| `customers.get` | `teamup.api.customers.get` | `read` | Read one customer. |
| `customers.getMissingForms` | `teamup.api.customers.getMissingForms` | `read` | List the forms and waivers a customer still has to complete. |
| `customers.list` | `teamup.api.customers.list` | `read` | List customers. Filter by name, email or date. |
| `customers.resendInvite` | `teamup.api.customers.resendInvite` | `destructive` | Email a customer their invitation again. |
| `customers.resendInvites` | `teamup.api.customers.resendInvites` | `destructive` | Email many customers their invitation again, by ID or by filter. This runs in the background. |
| `customers.sendMissingForms` | `teamup.api.customers.sendMissingForms` | `destructive` | Email a customer the list of forms and waivers they still have to complete. |
| `customers.update` | `teamup.api.customers.update` | `write` | Edit a customer. Fields left out keep their values. |
| `discountCodes.activateAll` | `teamup.api.discountCodes.activateAll` | `destructive` | Turn on every discount code that is off. |
| `discountCodes.create` | `teamup.api.discountCodes.create` | `destructive` | Add a discount code. Customers can use it right away. |
| `discountCodes.deactivateAll` | `teamup.api.discountCodes.deactivateAll` | `destructive` | Turn off every discount code. |
| `discountCodes.get` | `teamup.api.discountCodes.get` | `read` | Read one discount code. |
| `discountCodes.list` | `teamup.api.discountCodes.list` | `read` | List discount codes. |
| `discountCodes.update` | `teamup.api.discountCodes.update` | `destructive` | Change a discount code. |
| `discountGroups.list` | `teamup.api.discountGroups.list` | `read` | List groups of discount codes. |
| `discountRules.create` | `teamup.api.discountRules.create` | `destructive` | Add a rule for what a discount code covers. |
| `discountRules.delete` | `teamup.api.discountRules.delete` | `destructive` | Delete a rule for what a discount code covers. |
| `discountRules.get` | `teamup.api.discountRules.get` | `read` | Read one rule for what a discount code covers. |
| `discountRules.list` | `teamup.api.discountRules.list` | `read` | List rules for what discount codes cover. |
| `discountRules.update` | `teamup.api.discountRules.update` | `destructive` | Change a rule for what a discount code covers. |
| `events.cancel` | `teamup.api.events.cancel` | `destructive` | Cancel every class that matches a filter, such as a list of ids or dates. Customers who booked can be told. Check the filter with events.list first. |
| `events.confirmAttendance` | `teamup.api.events.confirmAttendance` | `write` | Mark a customer as present in a class. |
| `events.create` | `teamup.api.events.create` | `write` | Add a class or appointment. Customers can book it. |
| `events.get` | `teamup.api.events.get` | `read` | Read one class or appointment. |
| `events.getDeadlines` | `teamup.api.events.getDeadlines` | `read` | Read until when customers can book or cancel a class. |
| `events.list` | `teamup.api.events.list` | `read` | List classes and appointments. |
| `events.markNoShow` | `teamup.api.events.markNoShow` | `destructive` | Mark a customer as absent from a class. A penalty can follow. |
| `events.register` | `teamup.api.events.register` | `destructive` | Book a customer into a class. They can get a message, and it can use up a visit. |
| `events.reinstate` | `teamup.api.events.reinstate` | `destructive` | Bring back every cancelled class that matches a filter, such as a list of ids. Customers can book them again. |
| `events.saveByExternalId` | `teamup.api.events.saveByExternalId` | `destructive` | Create a class with your own ID, or replace the one that has it. |
| `events.unregister` | `teamup.api.events.unregister` | `destructive` | Take a customer out of a class. A late cancel can cost them a penalty. |
| `events.update` | `teamup.api.events.update` | `destructive` | Change a class or appointment. Customers who booked can be told. |
| `fees.calculate` | `teamup.api.fees.calculate` | `read` | Work out the fees on one payment. |
| `fees.calculateMany` | `teamup.api.fees.calculateMany` | `read` | Work out the fees on several payments. |
| `formReminders.get` | `teamup.api.formReminders.get` | `read` | Read how customers are reminded about missing forms and waivers. |
| `formReminders.getTemplateFields` | `teamup.api.formReminders.getTemplateFields` | `read` | List the fields you can use in the reminder about missing forms and waivers. |
| `formReminders.update` | `teamup.api.formReminders.update` | `destructive` | Change how and how often customers are emailed about missing forms and waivers. |
| `forms.create` | `teamup.api.forms.create` | `destructive` | Add a customer form. Customers it applies to are asked to fill it in. |
| `forms.delete` | `teamup.api.forms.delete` | `destructive` | Delete a customer form. |
| `forms.get` | `teamup.api.forms.get` | `read` | Read one customer form. |
| `forms.list` | `teamup.api.forms.list` | `read` | List customer forms. |
| `forms.reorder` | `teamup.api.forms.reorder` | `write` | Change the order of the customer forms. |
| `forms.send` | `teamup.api.forms.send` | `destructive` | Email a form to a customer to fill in. |
| `forms.update` | `teamup.api.forms.update` | `destructive` | Change a customer form. Customers it applies to are asked to fill it in. |
| `formSubmissions.create` | `teamup.api.formSubmissions.create` | `write` | Add a completed form. |
| `formSubmissions.get` | `teamup.api.formSubmissions.get` | `read` | Read one completed form. |
| `formSubmissions.list` | `teamup.api.formSubmissions.list` | `read` | List completed forms. |
| `giftCards.deliver` | `teamup.api.giftCards.deliver` | `destructive` | Email a gift card to its recipient. |
| `giftCards.get` | `teamup.api.giftCards.get` | `read` | Read one gift card. |
| `giftCards.getSettings` | `teamup.api.giftCards.getSettings` | `read` | Read how gift cards are sold. |
| `giftCards.getTemplateFields` | `teamup.api.giftCards.getTemplateFields` | `read` | List the fields you can use in the gift card email. |
| `giftCards.redeem` | `teamup.api.giftCards.redeem` | `destructive` | Turn a gift card into account credit for its recipient. It cannot be used again. |
| `giftCards.updateSettings` | `teamup.api.giftCards.updateSettings` | `destructive` | Change how gift cards are sold: amounts, pictures and expiry. |
| `images.get` | `teamup.api.images.get` | `read` | Read one image. |
| `images.upload` | `teamup.api.images.upload` | `write` | Upload an image of up to 10 MB. Pass its id where an operation takes an image. |
| `instructors.create` | `teamup.api.instructors.create` | `destructive` | Add an instructor. TeamUp gives them an account with the permissions you list and emails them. |
| `instructors.get` | `teamup.api.instructors.get` | `read` | Read one instructor. |
| `instructors.getAvailability` | `teamup.api.instructors.getAvailability` | `read` | Read when an instructor is free. |
| `instructors.getBlockedTimes` | `teamup.api.instructors.getBlockedTimes` | `read` | Read when an instructor cannot be booked. |
| `instructors.getPayCoverage` | `teamup.api.instructors.getPayCoverage` | `read` | Read which pay rate an instructor has for each venue and service. |
| `instructors.list` | `teamup.api.instructors.list` | `read` | List instructors. |
| `instructors.setBlockedTimes` | `teamup.api.instructors.setBlockedTimes` | `destructive` | Replace the times when an instructor cannot be booked. |
| `integrations.get` | `teamup.api.integrations.get` | `read` | Read which integrations the business uses. |
| `interactions.create` | `teamup.api.interactions.create` | `write` | Add a note or call with a customer. |
| `interactions.list` | `teamup.api.interactions.list` | `read` | List notes and calls with customers. |
| `invoices.get` | `teamup.api.invoices.get` | `read` | Read one invoice. |
| `invoices.list` | `teamup.api.invoices.list` | `read` | List invoices. |
| `jobs.get` | `teamup.api.jobs.get` | `read` | Read the state of a background job. |
| `joiningFees.list` | `teamup.api.joiningFees.list` | `read` | List joining fees. |
| `kisi.getConfig` | `teamup.api.kisi.getConfig` | `read` | Read the Kisi door access setup. The API key is left out. |
| `kisi.setKey` | `teamup.api.kisi.setKey` | `destructive` | Save the API key for Kisi door access. |
| `kisiGroups.get` | `teamup.api.kisiGroups.get` | `read` | Read one Kisi door group. |
| `kisiGroups.list` | `teamup.api.kisiGroups.list` | `read` | List Kisi door groups. |
| `leadForms.create` | `teamup.api.leadForms.create` | `destructive` | Add a lead form. A lead form is public, and can email an invite to people who fill it in. |
| `leadForms.delete` | `teamup.api.leadForms.delete` | `destructive` | Delete a lead form. |
| `leadForms.get` | `teamup.api.leadForms.get` | `read` | Read one lead form. |
| `leadForms.list` | `teamup.api.leadForms.list` | `read` | List lead forms. |
| `leadForms.update` | `teamup.api.leadForms.update` | `destructive` | Change a lead form. |
| `leadSources.create` | `teamup.api.leadSources.create` | `write` | Add a lead source. |
| `leadSources.get` | `teamup.api.leadSources.get` | `read` | Read one lead source. |
| `leadSources.list` | `teamup.api.leadSources.list` | `read` | List lead sources. |
| `leadSources.update` | `teamup.api.leadSources.update` | `write` | Change a lead source. |
| `marketingSuite.getConfig` | `teamup.api.marketingSuite.getConfig` | `read` | Read the Marketing Suite setup. |
| `marketingSuite.updateConfig` | `teamup.api.marketingSuite.updateConfig` | `destructive` | Choose whether new Marketing Suite contacts get a TeamUp invite by email. |
| `membershipCategories.create` | `teamup.api.membershipCategories.create` | `write` | Add a membership category. |
| `membershipCategories.delete` | `teamup.api.membershipCategories.delete` | `destructive` | Delete a membership category. |
| `membershipCategories.list` | `teamup.api.membershipCategories.list` | `read` | List membership categories. |
| `membershipCategories.reorder` | `teamup.api.membershipCategories.reorder` | `write` | Change the order of membership categories. |
| `membershipCategories.update` | `teamup.api.membershipCategories.update` | `write` | Change a membership category. |
| `membershipGrants.create` | `teamup.api.membershipGrants.create` | `destructive` | Add a kind of booking a membership allows. |
| `membershipGrants.list` | `teamup.api.membershipGrants.list` | `read` | List kinds of booking memberships allow. |
| `membershipHolds.get` | `teamup.api.membershipHolds.get` | `read` | Read one pause of a membership. |
| `membershipHolds.getPaymentResolution` | `teamup.api.membershipHolds.getPaymentResolution` | `read` | Read what happens to the payments of a membership after a pause. |
| `membershipHolds.list` | `teamup.api.membershipHolds.list` | `read` | List pauses of memberships. |
| `memberships.create` | `teamup.api.memberships.create` | `destructive` | Add a membership you sell. Customers can buy it if visible_to_customers is on. |
| `memberships.get` | `teamup.api.memberships.get` | `read` | Read one membership you sell. |
| `memberships.getAllotment` | `teamup.api.memberships.getAllotment` | `read` | Read how many visits a membership allows. |
| `memberships.list` | `teamup.api.memberships.list` | `read` | List memberships you sell. |
| `memberships.reorder` | `teamup.api.memberships.reorder` | `write` | Change the order of memberships. |
| `memberships.setAllotment` | `teamup.api.memberships.setAllotment` | `destructive` | Replace how many visits a membership allows. This changes what its customers can book. |
| `memberships.shareWithFamilies` | `teamup.api.memberships.shareWithFamilies` | `destructive` | Let the families of members use this membership too. |
| `memberships.update` | `teamup.api.memberships.update` | `destructive` | Change a membership you sell. Customers see the change when they buy. |
| `membershipTerms.list` | `teamup.api.membershipTerms.list` | `read` | List membership contract texts. |
| `membershipTerms.update` | `teamup.api.membershipTerms.update` | `destructive` | Change a membership contract text. Customers sign this text when they buy. |
| `offeringCategories.list` | `teamup.api.offeringCategories.list` | `read` | List service categories. |
| `offerings.create` | `teamup.api.offerings.create` | `destructive` | Add a service, such as a class or appointment type. Customers can see and book it. |
| `offerings.get` | `teamup.api.offerings.get` | `read` | Read one service, such as a class or appointment type. |
| `offerings.list` | `teamup.api.offerings.list` | `read` | List services, such as class and appointment types. |
| `offerings.reorder` | `teamup.api.offerings.reorder` | `write` | Change the order of services. |
| `offerings.update` | `teamup.api.offerings.update` | `destructive` | Change a service, such as a class or appointment type. Customers see the change, including the drop-in price. |
| `paymentMethods.delete` | `teamup.api.paymentMethods.delete` | `destructive` | Delete a saved payment method. |
| `paymentMethods.list` | `teamup.api.paymentMethods.list` | `read` | List saved payment methods. |
| `paymentPlans.create` | `teamup.api.paymentPlans.create` | `destructive` | Add a payment plan of a membership. Customers can buy the membership at this price. |
| `paymentPlans.get` | `teamup.api.paymentPlans.get` | `read` | Read one payment plan of a membership. |
| `paymentPlans.list` | `teamup.api.paymentPlans.list` | `read` | List payment plans of memberships. |
| `paymentPlans.update` | `teamup.api.paymentPlans.update` | `destructive` | Change a payment plan of a membership. |
| `paymentProcessors.list` | `teamup.api.paymentProcessors.list` | `read` | List payment processors. |
| `paymentSubscriptions.list` | `teamup.api.paymentSubscriptions.list` | `read` | List recurring payments. |
| `payRates.create` | `teamup.api.payRates.create` | `write` | Add an instructor pay rate. |
| `payRates.get` | `teamup.api.payRates.get` | `read` | Read one instructor pay rate. |
| `payRates.list` | `teamup.api.payRates.list` | `read` | List instructor pay rates. |
| `payRates.update` | `teamup.api.payRates.update` | `write` | Change an instructor pay rate. |
| `penaltyMessages.create` | `teamup.api.penaltyMessages.create` | `destructive` | Add an email that customers get about late cancels and no-shows. |
| `penaltyMessages.delete` | `teamup.api.penaltyMessages.delete` | `destructive` | Delete an email about late cancels and no-shows. |
| `penaltyMessages.get` | `teamup.api.penaltyMessages.get` | `read` | Read one email about late cancels and no-shows. |
| `penaltyMessages.getSettings` | `teamup.api.penaltyMessages.getSettings` | `read` | Read the settings for messages about late cancels and no-shows. |
| `penaltyMessages.list` | `teamup.api.penaltyMessages.list` | `read` | List the emails customers get about late cancels and no-shows. |
| `penaltyMessages.update` | `teamup.api.penaltyMessages.update` | `destructive` | Change an email that customers get about late cancels and no-shows. |
| `penaltySystems.create` | `teamup.api.penaltySystems.create` | `destructive` | Add a rule set for late cancels and no-shows. Customers can be charged. |
| `penaltySystems.get` | `teamup.api.penaltySystems.get` | `read` | Read one rule set for late cancels and no-shows. |
| `penaltySystems.list` | `teamup.api.penaltySystems.list` | `read` | List rule sets for late cancels and no-shows. |
| `penaltySystems.update` | `teamup.api.penaltySystems.update` | `destructive` | Change a rule set for late cancels and no-shows. Customers can be charged. |
| `penaltySystems.voidPending` | `teamup.api.penaltySystems.voidPending` | `destructive` | Drop the penalties of a rule set that are not charged yet. |
| `policies.get` | `teamup.api.policies.get` | `read` | Read one policy. |
| `policies.list` | `teamup.api.policies.list` | `read` | List policies. |
| `purchaseFees.get` | `teamup.api.purchaseFees.get` | `read` | Read one tax or fee on purchases. |
| `purchaseFees.list` | `teamup.api.purchaseFees.list` | `read` | List taxes and fees on purchases. |
| `pushSettings.get` | `teamup.api.pushSettings.get` | `read` | Read which push notifications customers get. |
| `pushSettings.update` | `teamup.api.pushSettings.update` | `destructive` | Turn push notifications to customers on or off. Types you leave out keep their setting. |
| `recurringBookings.get` | `teamup.api.recurringBookings.get` | `read` | Read one standing booking. |
| `recurringBookings.list` | `teamup.api.recurringBookings.list` | `read` | List standing bookings. |
| `recurringBookings.update` | `teamup.api.recurringBookings.update` | `destructive` | Change a standing booking. |
| `registrationBlocks.get` | `teamup.api.registrationBlocks.get` | `read` | Read one block that stops a customer from booking. |
| `registrationBlocks.list` | `teamup.api.registrationBlocks.list` | `read` | List blocks that stop customers from booking. |
| `registrationOptions.list` | `teamup.api.registrationOptions.list` | `read` | List ways to book services. |
| `registrationTimelines.list` | `teamup.api.registrationTimelines.list` | `read` | List sets of booking deadlines. |
| `reports.attendances` | `teamup.api.reports.attendances` | `read` | Read the report on class bookings, one row each. Choose columns, dates and filters. |
| `reports.attendancesGrouped` | `teamup.api.reports.attendancesGrouped` | `read` | Count class bookings, grouped by the columns you choose. |
| `reports.attendanceStrikes` | `teamup.api.reports.attendanceStrikes` | `read` | Read the report on late cancels and no-shows, one row each. Choose columns, dates and filters. |
| `reports.attendanceStrikesGrouped` | `teamup.api.reports.attendanceStrikesGrouped` | `read` | Count late cancels and no-shows, grouped by the columns you choose. |
| `reports.classes` | `teamup.api.reports.classes` | `read` | Read the report on classes, one row each. Choose columns, dates and filters. |
| `reports.classesGrouped` | `teamup.api.reports.classesGrouped` | `read` | Count classes, grouped by the columns you choose. |
| `reports.contentViews` | `teamup.api.reports.contentViews` | `read` | Read the report on on-demand video views, one row each. Choose columns, dates and filters. |
| `reports.contentViewsGrouped` | `teamup.api.reports.contentViewsGrouped` | `read` | Count on-demand video views, grouped by the columns you choose. |
| `reports.courseSessionAttendances` | `teamup.api.reports.courseSessionAttendances` | `read` | Read the report on course session bookings, one row each. Choose columns, dates and filters. |
| `reports.courseSessionAttendancesGrouped` | `teamup.api.reports.courseSessionAttendancesGrouped` | `read` | Count course session bookings, grouped by the columns you choose. |
| `reports.customerCredits` | `teamup.api.reports.customerCredits` | `read` | Read the report on account credit, one row each. Choose columns, dates and filters. |
| `reports.customerCrmProgression` | `teamup.api.reports.customerCrmProgression` | `read` | Read the report on how customers move through statuses, one row each. Choose columns, dates and filters. |
| `reports.customerFieldChanges` | `teamup.api.reports.customerFieldChanges` | `read` | Read the report on changes to customer fields, one row each. Choose columns, dates and filters. |
| `reports.customerMembershipHolds` | `teamup.api.reports.customerMembershipHolds` | `read` | Read the report on membership pauses, one row each. Choose columns, dates and filters. |
| `reports.customerMembershipHoldsGrouped` | `teamup.api.reports.customerMembershipHoldsGrouped` | `read` | Count membership pauses, grouped by the columns you choose. |
| `reports.customerMemberships` | `teamup.api.reports.customerMemberships` | `read` | Read the report on memberships customers have, one row each. Choose columns, dates and filters. |
| `reports.customerMembershipsGrouped` | `teamup.api.reports.customerMembershipsGrouped` | `read` | Count memberships customers have, grouped by the columns you choose. |
| `reports.customerReferrals` | `teamup.api.reports.customerReferrals` | `read` | Read the report on referrals, one row each. Choose columns, dates and filters. |
| `reports.customerReferralsGrouped` | `teamup.api.reports.customerReferralsGrouped` | `read` | Count referrals, grouped by the columns you choose. |
| `reports.customers` | `teamup.api.reports.customers` | `read` | Read the report on customers, one row each. Choose columns, dates and filters. |
| `reports.customersGrouped` | `teamup.api.reports.customersGrouped` | `read` | Count customers, grouped by the columns you choose. |
| `reports.discountCodeUses` | `teamup.api.reports.discountCodeUses` | `read` | Read the report on uses of discount codes, one row each. Choose columns, dates and filters. |
| `reports.discountCodeUsesGrouped` | `teamup.api.reports.discountCodeUsesGrouped` | `read` | Count uses of discount codes, grouped by the columns you choose. |
| `reports.giftCards` | `teamup.api.reports.giftCards` | `read` | Read the report on gift cards, one row each. Choose columns, dates and filters. |
| `reports.instructedSessions` | `teamup.api.reports.instructedSessions` | `read` | Read the report on sessions instructors taught, one row each. Choose columns, dates and filters. |
| `reports.instructors` | `teamup.api.reports.instructors` | `read` | Read the report on what each instructor taught and earned, one row each. Choose columns, dates and filters. |
| `reports.invoiceLineItems` | `teamup.api.reports.invoiceLineItems` | `read` | Read the report on invoice lines, one row each. Choose columns, dates and filters. |
| `reports.invoiceLineItemsGrouped` | `teamup.api.reports.invoiceLineItemsGrouped` | `read` | Count invoice lines, grouped by the columns you choose. |
| `reports.invoices` | `teamup.api.reports.invoices` | `read` | Read the report on invoices, one row each. Choose columns, dates and filters. |
| `reports.invoicesGrouped` | `teamup.api.reports.invoicesGrouped` | `read` | Count invoices, grouped by the columns you choose. |
| `reports.smsMessages` | `teamup.api.reports.smsMessages` | `read` | Read the report on text messages, one row each. Choose columns, dates and filters. |
| `reports.smsMessagesGrouped` | `teamup.api.reports.smsMessagesGrouped` | `read` | Count text messages, grouped by the columns you choose. |
| `reports.storeOrderItems` | `teamup.api.reports.storeOrderItems` | `read` | Read the report on shop items sold, one row each. Choose columns, dates and filters. |
| `reports.storeOrderItemsGrouped` | `teamup.api.reports.storeOrderItemsGrouped` | `read` | Count shop items sold, grouped by the columns you choose. |
| `reports.storeOrders` | `teamup.api.reports.storeOrders` | `read` | Read the report on shop orders, one row each. Choose columns, dates and filters. |
| `reports.waiverSignatures` | `teamup.api.reports.waiverSignatures` | `read` | Read the report on signed waivers, one row each. Choose columns, dates and filters. |
| `rooms.create` | `teamup.api.rooms.create` | `write` | Add a room. |
| `rooms.get` | `teamup.api.rooms.get` | `read` | Read one room. |
| `rooms.list` | `teamup.api.rooms.list` | `read` | List rooms. |
| `rooms.reorder` | `teamup.api.rooms.reorder` | `write` | Change the order of the rooms in a venue. |
| `rooms.update` | `teamup.api.rooms.update` | `write` | Change a room. |
| `segments.create` | `teamup.api.segments.create` | `write` | Add a customer segment. |
| `segments.delete` | `teamup.api.segments.delete` | `destructive` | Delete a customer segment. |
| `segments.get` | `teamup.api.segments.get` | `read` | Read one customer segment. |
| `segments.list` | `teamup.api.segments.list` | `read` | List customer segments. |
| `segments.update` | `teamup.api.segments.update` | `write` | Change a customer segment. |
| `signedWaivers.create` | `teamup.api.signedWaivers.create` | `write` | Add a signed waiver. |
| `signedWaivers.downloadPdf` | `teamup.api.signedWaivers.downloadPdf` | `read` | Download a signed waiver as a PDF. |
| `signedWaivers.get` | `teamup.api.signedWaivers.get` | `read` | Read one signed waiver. |
| `signedWaivers.list` | `teamup.api.signedWaivers.list` | `read` | List signed waivers. |
| `slots.get` | `teamup.api.slots.get` | `read` | Read one appointment or room slot. |
| `slots.list` | `teamup.api.slots.list` | `read` | List free appointment and room slots. |
| `slots.register` | `teamup.api.slots.register` | `destructive` | Book a customer into a free slot. They can get a message. |
| `staff.create` | `teamup.api.staff.create` | `destructive` | Add a staff member. TeamUp gives them an account with the permissions you list and emails them. |
| `staff.list` | `teamup.api.staff.list` | `read` | List staff members. |
| `statusChanges.get` | `teamup.api.statusChanges.get` | `read` | Read one status change of a customer. |
| `statusChanges.list` | `teamup.api.statusChanges.list` | `read` | List status changes of customers. |
| `statuses.get` | `teamup.api.statuses.get` | `read` | Read one customer status. |
| `statuses.getDefaults` | `teamup.api.statuses.getDefaults` | `read` | Read the standard settings of a customer status. |
| `statuses.list` | `teamup.api.statuses.list` | `read` | List customer statuses. |
| `statuses.update` | `teamup.api.statuses.update` | `destructive` | Change a customer status. The new conditions can move customers to another status and start automations. |
| `statusEvaluations.get` | `teamup.api.statusEvaluations.get` | `read` | Read one run that sorted customers into statuses. |
| `statusEvaluations.list` | `teamup.api.statusEvaluations.list` | `read` | List runs that sorted customers into statuses. |
| `storeAttributes.create` | `teamup.api.storeAttributes.create` | `write` | Add a product attribute, such as size. |
| `storeAttributes.delete` | `teamup.api.storeAttributes.delete` | `destructive` | Delete a product attribute, such as size. |
| `storeAttributes.list` | `teamup.api.storeAttributes.list` | `read` | List product attributes, such as size. |
| `storeInventory.create` | `teamup.api.storeInventory.create` | `destructive` | Add a stock change. |
| `storeInventory.list` | `teamup.api.storeInventory.list` | `read` | List stock changes. |
| `storeOrderItems.confirmDelivery` | `teamup.api.storeOrderItems.confirmDelivery` | `destructive` | Mark a shop item as handed over. This cannot be undone. |
| `storeOrderItems.create` | `teamup.api.storeOrderItems.create` | `destructive` | Add a shop order item. |
| `storeOrderItems.delete` | `teamup.api.storeOrderItems.delete` | `destructive` | Delete a shop order item. |
| `storeOrderItems.list` | `teamup.api.storeOrderItems.list` | `read` | List shop order items. |
| `storeOrderItems.update` | `teamup.api.storeOrderItems.update` | `destructive` | Change a shop order item. |
| `storeOrders.cancel` | `teamup.api.storeOrders.cancel` | `destructive` | Cancel a shop order. |
| `storeOrders.create` | `teamup.api.storeOrders.create` | `destructive` | Add a shop order. |
| `storeOrders.get` | `teamup.api.storeOrders.get` | `read` | Read one shop order. |
| `storeOrders.getCheckoutLink` | `teamup.api.storeOrders.getCheckoutLink` | `write` | Check a shop order and get the link to pay for it. |
| `storeOrders.list` | `teamup.api.storeOrders.list` | `read` | List shop orders. |
| `storeProducts.create` | `teamup.api.storeProducts.create` | `destructive` | Add a shop product. Customers can buy it if its status allows. |
| `storeProducts.delete` | `teamup.api.storeProducts.delete` | `destructive` | Delete a shop product. |
| `storeProducts.get` | `teamup.api.storeProducts.get` | `read` | Read one shop product. |
| `storeProducts.list` | `teamup.api.storeProducts.list` | `read` | List shop products. |
| `storeProducts.reorder` | `teamup.api.storeProducts.reorder` | `write` | Change the order of shop products. |
| `storeProducts.update` | `teamup.api.storeProducts.update` | `destructive` | Change a shop product. Customers see the change right away. |
| `storeSettings.get` | `teamup.api.storeSettings.get` | `read` | Read the shop settings. |
| `storeSettings.update` | `teamup.api.storeSettings.update` | `destructive` | Turn the shop on or off, or change its purchase terms. |
| `storeVariants.create` | `teamup.api.storeVariants.create` | `destructive` | Add a product variant. Customers can buy it once it is active. |
| `storeVariants.delete` | `teamup.api.storeVariants.delete` | `destructive` | Delete a product variant. |
| `storeVariants.get` | `teamup.api.storeVariants.get` | `read` | Read one product variant. |
| `storeVariants.list` | `teamup.api.storeVariants.list` | `read` | List product variants. |
| `storeVariants.update` | `teamup.api.storeVariants.update` | `destructive` | Change a product variant. Customers see price and stock right away. |
| `venues.create` | `teamup.api.venues.create` | `write` | Add a venue. |
| `venues.get` | `teamup.api.venues.get` | `read` | Read one venue. |
| `venues.getBlockedTimes` | `teamup.api.venues.getBlockedTimes` | `read` | Read when a venue cannot be booked. |
| `venues.list` | `teamup.api.venues.list` | `read` | List venues. |
| `venues.setArchived` | `teamup.api.venues.setArchived` | `destructive` | Archive a venue or bring it back. Archiving one that is in use needs confirm_archive, and stops bookings there. |
| `venues.setBlockedTimes` | `teamup.api.venues.setBlockedTimes` | `destructive` | Replace the times when a venue cannot be booked. |
| `venues.update` | `teamup.api.venues.update` | `write` | Change a venue. Use venues.setArchived to archive it. |
| `waivers.archive` | `teamup.api.waivers.archive` | `destructive` | Archive a waiver. Customers no longer sign it, and old signatures stay. |
| `waivers.create` | `teamup.api.waivers.create` | `destructive` | Add a waiver. Customers it applies to are asked to sign it. |
| `waivers.get` | `teamup.api.waivers.get` | `read` | Read one waiver. |
| `waivers.list` | `teamup.api.waivers.list` | `read` | List waivers. |
| `waivers.reorder` | `teamup.api.waivers.reorder` | `write` | Change the order of waivers. |
| `waivers.replace` | `teamup.api.waivers.replace` | `destructive` | Archive a waiver and make a new copy you can edit. Customers may have to sign again. |
| `waivers.send` | `teamup.api.waivers.send` | `destructive` | Email a waiver to a customer to sign. |
| `waivers.update` | `teamup.api.waivers.update` | `destructive` | Change a waiver. |
| `webhookDeliveries.get` | `teamup.api.webhookDeliveries.get` | `read` | Read one webhook delivery with its contents. |
| `webhookDeliveries.list` | `teamup.api.webhookDeliveries.list` | `read` | List what was sent to a webhook, newest first. TeamUp keeps this for 182 days. |
| `webhookDestinations.create` | `teamup.api.webhookDestinations.create` | `destructive` | Add a webhook. It gets the IDs of customers and events. TeamUp does not sign what it sends. |
| `webhookDestinations.delete` | `teamup.api.webhookDestinations.delete` | `destructive` | Delete a webhook. |
| `webhookDestinations.get` | `teamup.api.webhookDestinations.get` | `read` | Read one webhook. |
| `webhookDestinations.list` | `teamup.api.webhookDestinations.list` | `read` | List webhooks. |
| `webhookDestinations.update` | `teamup.api.webhookDestinations.update` | `destructive` | Change a webhook. |
| `wellhubVenues.create` | `teamup.api.wellhubVenues.create` | `destructive` | Add a link between a venue and a Wellhub gym. Wellhub members can book there. |
| `wellhubVenues.delete` | `teamup.api.wellhubVenues.delete` | `destructive` | Delete a link between a venue and a Wellhub gym. |
| `wellhubVenues.list` | `teamup.api.wellhubVenues.list` | `read` | List links between venues and Wellhub gyms. |
| `wellhubVenues.update` | `teamup.api.wellhubVenues.update` | `destructive` | Change a link between a venue and a Wellhub gym. |
| `workflowActions.create` | `teamup.api.workflowActions.create` | `destructive` | Add a step of an automation. Steps can email or text customers. |
| `workflowActions.delete` | `teamup.api.workflowActions.delete` | `destructive` | Delete a step of an automation. |
| `workflowActions.get` | `teamup.api.workflowActions.get` | `read` | Read one step of an automation. |
| `workflowActions.list` | `teamup.api.workflowActions.list` | `read` | List steps of automations. |
| `workflowActions.update` | `teamup.api.workflowActions.update` | `destructive` | Change a step of an automation. Steps can email or text customers. |
| `workflows.create` | `teamup.api.workflows.create` | `write` | Add an automation. Add steps with workflowActions.create. |
| `workflows.get` | `teamup.api.workflows.get` | `read` | Read one automation. |
| `workflows.getActionType` | `teamup.api.workflows.getActionType` | `read` | Read what a kind of automation step does and needs. |
| `workflows.getTrigger` | `teamup.api.workflows.getTrigger` | `read` | Read what starts an automation. |
| `workflows.list` | `teamup.api.workflows.list` | `read` | List automations. |
| `workflows.update` | `teamup.api.workflows.update` | `write` | Change an automation. |
| `zoomUsers.list` | `teamup.api.zoomUsers.list` | `read` | List Zoom users. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/teamup

## License

Apache-2.0
