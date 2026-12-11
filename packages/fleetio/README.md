# @corsair-dev/fleetio

Manage Fleetio vehicles, equipment, inspections, maintenance, inventory, and signed fleet events.

## Install

```bash
pnpm add @corsair-dev/fleetio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accidents.create` | `fleetio.api.accidents.create` | `write` | Creates a new Accident. |
| `accidents.delete` | `fleetio.api.accidents.delete` | `destructive` | Delete an Accident. |
| `accidents.get` | `fleetio.api.accidents.get` | `read` | Retrieve the details of an existing Accident. |
| `accidents.list` | `fleetio.api.accidents.list` | `read` | Returns a list of Accidents belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `accidents.update` | `fleetio.api.accidents.update` | `write` | Update an Accident. The `external_id` is set when an Accident is created and is ignored here. |
| `accounts.list` | `fleetio.api.accounts.list` | `read` | Allows you to see information about the corresponding account(s) related to a given API key or Organization, such as the company name and address. :::info This endpoint does not require you to pass in the `Account-Token` header. When not using an Organization Token, the API key must be passed in via the Authorization header as this API key is what is used to lookup the associated accounts. If this endpoint is authenticated using an Organization Token, all owner account memberships for accounts associated with the organization will be returned. :::. Pass next_cursor as start_cursor to continue paging. |
| `acquisitions.create` | `fleetio.api.acquisitions.create` | `write` | Creates a new Acquisition. |
| `acquisitions.delete` | `fleetio.api.acquisitions.delete` | `destructive` | Delete an Acquisition. |
| `acquisitions.get` | `fleetio.api.acquisitions.get` | `read` | Retrieve the details of an existing Acquisition. |
| `acquisitions.list` | `fleetio.api.acquisitions.list` | `read` | Returns a list of your Acquisitions. Pass next_cursor as start_cursor to continue paging. |
| `acquisitions.update` | `fleetio.api.acquisitions.update` | `write` | Update a Acquisition. |
| `axleConfigs.create` | `fleetio.api.axleConfigs.create` | `write` | Creates a new Axle Configuration. |
| `axleConfigs.get` | `fleetio.api.axleConfigs.get` | `read` | Retrieve the details of an existing Axle Configuration. |
| `axleConfigs.list` | `fleetio.api.axleConfigs.list` | `read` | Returns a list of Axle Configurations. Pass next_cursor as start_cursor to continue paging. |
| `axleConfigTemplates.list` | `fleetio.api.axleConfigTemplates.list` | `read` | Returns a list of standard Axle Config Templates. Custom templates are not included. Pass next_cursor as start_cursor to continue paging. |
| `chargingEntries.create` | `fleetio.api.chargingEntries.create` | `write` | Creates a new Charging Entry. |
| `chargingEntries.delete` | `fleetio.api.chargingEntries.delete` | `destructive` | Delete a Charging Entry. |
| `chargingEntries.get` | `fleetio.api.chargingEntries.get` | `read` | Retrieve the details of an existing Charging Entry. |
| `chargingEntries.list` | `fleetio.api.chargingEntries.list` | `read` | Returns a list of Charging Entries belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `chargingEntries.update` | `fleetio.api.chargingEntries.update` | `write` | Update a Charging Entry. |
| `comments.create` | `fleetio.api.comments.create` | `write` | Creates a new comment. |
| `comments.delete` | `fleetio.api.comments.delete` | `destructive` | Delete a Comment. |
| `comments.get` | `fleetio.api.comments.get` | `read` | Retrieve the details of an existing Comment. |
| `comments.list` | `fleetio.api.comments.list` | `read` | Returns a list of your comments. Pass next_cursor as start_cursor to continue paging. |
| `comments.update` | `fleetio.api.comments.update` | `write` | Update a Comment. |
| `contactRenewalReminders.create` | `fleetio.api.contactRenewalReminders.create` | `write` | Creates a new ContactRenewalReminder. |
| `contactRenewalReminders.delete` | `fleetio.api.contactRenewalReminders.delete` | `destructive` | Delete a Contact Renewal Reminder. |
| `contactRenewalReminders.get` | `fleetio.api.contactRenewalReminders.get` | `read` | Retrieve the details of an existing Contact Renewal Reminder. |
| `contactRenewalReminders.list` | `fleetio.api.contactRenewalReminders.list` | `read` | Returns a list of your ContactRenewalReminders. Pass next_cursor as start_cursor to continue paging. |
| `contactRenewalReminders.update` | `fleetio.api.contactRenewalReminders.update` | `write` | Update a ContactRenewalReminder. |
| `contactRenewalTypes.create` | `fleetio.api.contactRenewalTypes.create` | `write` | Creates a new Contact Renewal Type. |
| `contactRenewalTypes.delete` | `fleetio.api.contactRenewalTypes.delete` | `destructive` | Delete a Contact Renewal Type. |
| `contactRenewalTypes.get` | `fleetio.api.contactRenewalTypes.get` | `read` | Retrieve the details of an existing Contact Renewal Type. |
| `contactRenewalTypes.list` | `fleetio.api.contactRenewalTypes.list` | `read` | Returns a list of your Contact Renewal Types. Pass next_cursor as start_cursor to continue paging. |
| `contactRenewalTypes.update` | `fleetio.api.contactRenewalTypes.update` | `write` | Update a Contact Renewal Type. |
| `contacts.archive` | `fleetio.api.contacts.archive` | `destructive` | Archives a contact. |
| `contacts.create` | `fleetio.api.contacts.create` | `write` | Creates a new contact. :::info `account_membership_attributes` are only available to Fleetio partners with an Organization Token or Partner Token. When your Account has localization enabled, record set names are matched in the language of the User who owns the API key. Set the `*_record_set_id` fields instead of `*_record_set_name` for results that do not depend on language; find the IDs with List Record Sets. :::. |
| `contacts.delete` | `fleetio.api.contacts.delete` | `destructive` | Deletes a contact. |
| `contacts.get` | `fleetio.api.contacts.get` | `read` | Retrieves the details of an existing contact. |
| `contacts.list` | `fleetio.api.contacts.list` | `read` | Returns a list of contacts excluding archived. Pass next_cursor as start_cursor to continue paging. |
| `contacts.listArchived` | `fleetio.api.contacts.listArchived` | `read` | Returns a list of archived contacts. Pass next_cursor as start_cursor to continue paging. |
| `contacts.restore` | `fleetio.api.contacts.restore` | `destructive` | Restores a contact. |
| `contacts.search` | `fleetio.api.contacts.search` | `read` | Returns a list of contacts excluding archived. Matches behavior of `List` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging. |
| `contacts.searchArchived` | `fleetio.api.contacts.searchArchived` | `read` | Returns a list of archived contacts. Matches behavior of `Archived` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging. |
| `contacts.update` | `fleetio.api.contacts.update` | `write` | Updates a contact. :::info `account_membership_attributes` are only available to Fleetio partners with an Organization Token or Partner Token. Additionally, you cannot modify the email, username, or password of an already existing user using the `user_attributes` in this endpoint. When your Account has localization enabled, record set names are matched in the language of the User who owns the API key. Set the `*_record_set_id` fields instead of `*_record_set_name` for results that do not depend on language; find the IDs with List Record Sets. :::. |
| `customFields.list` | `fleetio.api.customFields.list` | `read` | Returns a list of custom fields defined for your account. For details, please see our guide on Custom Fields. Pass next_cursor as start_cursor to continue paging. |
| `customObjects.create` | `fleetio.api.customObjects.create` | `write` | Creates a new Custom Object from a Custom Records on your account. |
| `customObjects.delete` | `fleetio.api.customObjects.delete` | `destructive` | Deletes an existing Custom Object. |
| `customObjects.get` | `fleetio.api.customObjects.get` | `read` | Returns a single Custom Object by Fleetio id. |
| `customObjects.list` | `fleetio.api.customObjects.list` | `read` | Returns a paginated list of Custom Objects for a single Custom Records. Pass next_cursor as start_cursor to continue paging. |
| `customObjects.update` | `fleetio.api.customObjects.update` | `write` | Updates an existing Custom Object on your account. |
| `customObjectTemplates.create` | `fleetio.api.customObjectTemplates.create` | `write` | Creates a new Custom Record on your account. |
| `customObjectTemplates.delete` | `fleetio.api.customObjectTemplates.delete` | `destructive` | Deletes an existing Custom Record from your account. For delete requests, the `{id}` path segment must be the custom record's Fleetio id. |
| `customObjectTemplates.get` | `fleetio.api.customObjectTemplates.get` | `read` | Returns a single Custom Record. For `GET` requests, the `{id}` path segment accepts either the custom record `id` or its `key`. |
| `customObjectTemplates.list` | `fleetio.api.customObjectTemplates.list` | `read` | Returns a paginated list of Custom Records belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `customObjectTemplates.update` | `fleetio.api.customObjectTemplates.update` | `write` | Updates an existing Custom Record on your account. For update requests, the `{id}` path segment must be the custom record's Fleetio id. |
| `equipment.archive` | `fleetio.api.equipment.archive` | `destructive` | Archive an Equipment record. |
| `equipment.create` | `fleetio.api.equipment.create` | `write` | Creates a new Equipment. |
| `equipment.delete` | `fleetio.api.equipment.delete` | `destructive` | Delete an Equipment record. |
| `equipment.get` | `fleetio.api.equipment.get` | `read` | Retrieve the details of an existing Equipment. |
| `equipment.list` | `fleetio.api.equipment.list` | `read` | Returns a list of your Equipment. Archived Equipment is not included in the results. Pass next_cursor as start_cursor to continue paging. |
| `equipment.restore` | `fleetio.api.equipment.restore` | `destructive` | Restore an Equipment record. |
| `equipment.update` | `fleetio.api.equipment.update` | `write` | Update a Equipment. |
| `equipmentAssignments.create` | `fleetio.api.equipmentAssignments.create` | `destructive` | Create an Equipment Assignment. |
| `equipmentAssignments.list` | `fleetio.api.equipmentAssignments.list` | `read` | List Equipment Assignments. Pass next_cursor as start_cursor to continue paging. |
| `equipmentAssignments.unassign` | `fleetio.api.equipmentAssignments.unassign` | `destructive` | Unassign an Equipment Assignment. |
| `equipmentLocationEntries.create` | `fleetio.api.equipmentLocationEntries.create` | `write` | Create a new LocationEntry. If you need to create many Location Entries at once, use the Bulk API to avoid Rate Limiting errors. |
| `equipmentLocationEntries.delete` | `fleetio.api.equipmentLocationEntries.delete` | `destructive` | Delete a Location Entry. |
| `equipmentLocationEntries.get` | `fleetio.api.equipmentLocationEntries.get` | `read` | Retrieve the details of a LocationEntry. |
| `equipmentLocationEntries.list` | `fleetio.api.equipmentLocationEntries.list` | `read` | Returns a list of your Location Entries. Pass next_cursor as start_cursor to continue paging. |
| `equipmentLocationEntries.update` | `fleetio.api.equipmentLocationEntries.update` | `write` | Updates an existing LocationEntry. |
| `equipmentStatuses.create` | `fleetio.api.equipmentStatuses.create` | `write` | Creates a new Equipment Status. |
| `equipmentStatuses.delete` | `fleetio.api.equipmentStatuses.delete` | `destructive` | Delete an Equipment Status. |
| `equipmentStatuses.get` | `fleetio.api.equipmentStatuses.get` | `read` | Retrieve the details of an existing Equipment Status. |
| `equipmentStatuses.list` | `fleetio.api.equipmentStatuses.list` | `read` | Returns a list of Equipment Statuses belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `equipmentStatuses.update` | `fleetio.api.equipmentStatuses.update` | `write` | Update an Equipment Status. |
| `equipmentTypes.create` | `fleetio.api.equipmentTypes.create` | `write` | Creates a new Equipment Type. |
| `equipmentTypes.delete` | `fleetio.api.equipmentTypes.delete` | `destructive` | Delete an Equipment Type. |
| `equipmentTypes.get` | `fleetio.api.equipmentTypes.get` | `read` | Retrieve the details of an existing Equipment Type. |
| `equipmentTypes.list` | `fleetio.api.equipmentTypes.list` | `read` | Returns a list of Equipment Types belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `equipmentTypes.update` | `fleetio.api.equipmentTypes.update` | `write` | Update an Equipment Type. |
| `expenseEntries.create` | `fleetio.api.expenseEntries.create` | `write` | Creates a new Expense Entry. |
| `expenseEntries.delete` | `fleetio.api.expenseEntries.delete` | `destructive` | Delete an Expense Entry. |
| `expenseEntries.get` | `fleetio.api.expenseEntries.get` | `read` | Retrieve the details of a Expense Entry. |
| `expenseEntries.list` | `fleetio.api.expenseEntries.list` | `read` | List your Expense Entries. Pass next_cursor as start_cursor to continue paging. |
| `expenseEntries.update` | `fleetio.api.expenseEntries.update` | `write` | Update a Expense Entry. |
| `expenseEntryTypes.create` | `fleetio.api.expenseEntryTypes.create` | `write` | Creates a new Expense Entry Type. |
| `expenseEntryTypes.delete` | `fleetio.api.expenseEntryTypes.delete` | `destructive` | Delete an Expense Entry Type. |
| `expenseEntryTypes.get` | `fleetio.api.expenseEntryTypes.get` | `read` | Retrieve the details of an Expense Entry Type. |
| `expenseEntryTypes.list` | `fleetio.api.expenseEntryTypes.list` | `read` | List your Expense Entry Types. Pass next_cursor as start_cursor to continue paging. |
| `expenseEntryTypes.update` | `fleetio.api.expenseEntryTypes.update` | `write` | Update an Expense Entry Type. |
| `faultRules.create` | `fleetio.api.faultRules.create` | `write` | Creates a new Fault Rule. |
| `faultRules.delete` | `fleetio.api.faultRules.delete` | `destructive` | Delete a Fault Rule. |
| `faultRules.get` | `fleetio.api.faultRules.get` | `read` | Retrieve the details of an existing FaultRule. |
| `faultRules.list` | `fleetio.api.faultRules.list` | `read` | Returns a list of your Fault Rules. Pass next_cursor as start_cursor to continue paging. |
| `faultRules.update` | `fleetio.api.faultRules.update` | `write` | Update a FaultRule. |
| `faults.create` | `fleetio.api.faults.create` | `write` | Create a new Fault Record. If you need to create many Faults at once, use the Bulk API to avoid Rate Limiting errors. |
| `faults.delete` | `fleetio.api.faults.delete` | `destructive` | Delete a Fault Record. |
| `faults.get` | `fleetio.api.faults.get` | `read` | Retrieve the details of a Fault Record. |
| `faults.list` | `fleetio.api.faults.list` | `read` | Returns a list of the Faults recorded for all vehicles in your account. Pass next_cursor as start_cursor to continue paging. |
| `faults.update` | `fleetio.api.faults.update` | `write` | Update a Fault Record. |
| `fuelEntries.create` | `fleetio.api.fuelEntries.create` | `write` | Creates a new Fuel Entry. |
| `fuelEntries.delete` | `fleetio.api.fuelEntries.delete` | `destructive` | Delete a Fuel Entry. |
| `fuelEntries.get` | `fleetio.api.fuelEntries.get` | `read` | Retrieve the details of an existing Fuel Entry. |
| `fuelEntries.list` | `fleetio.api.fuelEntries.list` | `read` | Returns a list of Fuel Entries belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `fuelEntries.update` | `fleetio.api.fuelEntries.update` | `write` | Update a Fuel Entry. |
| `fuelTypes.create` | `fleetio.api.fuelTypes.create` | `write` | Creates a new Fuel Type. |
| `fuelTypes.delete` | `fleetio.api.fuelTypes.delete` | `destructive` | Delete a Fuel Type. |
| `fuelTypes.get` | `fleetio.api.fuelTypes.get` | `read` | Retrieve the details of an existing Fuel Type. |
| `fuelTypes.list` | `fleetio.api.fuelTypes.list` | `read` | Returns a list of Fuel Types belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `fuelTypes.update` | `fleetio.api.fuelTypes.update` | `write` | Update a Fuel Type. |
| `groups.create` | `fleetio.api.groups.create` | `write` | Creates a new Group. |
| `groups.delete` | `fleetio.api.groups.delete` | `destructive` | Delete a Group. |
| `groups.get` | `fleetio.api.groups.get` | `read` | Retrieve the details of an existing Group. |
| `groups.list` | `fleetio.api.groups.list` | `read` | Returns a list of Groups belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `groups.update` | `fleetio.api.groups.update` | `write` | Update a Group. |
| `imports.getResults` | `fleetio.api.imports.getResults` | `read` | Retrieve the row results for an existing Import. Pass next_cursor as start_cursor to continue paging. |
| `imports.list` | `fleetio.api.imports.list` | `read` | Returns a list of Imports belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `inspectionForms.get` | `fleetio.api.inspectionForms.get` | `read` | Returns a single Inspection Form. |
| `inspectionForms.list` | `fleetio.api.inspectionForms.list` | `read` | Returns a list of Inspection Forms. Pass next_cursor as start_cursor to continue paging. |
| `inspectionSchedules.get` | `fleetio.api.inspectionSchedules.get` | `read` | Retrieve an Inspection Schedule. |
| `inspectionSchedules.list` | `fleetio.api.inspectionSchedules.list` | `read` | Returns a list of Inspection Schedules. Pass next_cursor as start_cursor to continue paging. |
| `inventoryAdjustmentReasons.list` | `fleetio.api.inventoryAdjustmentReasons.list` | `read` | Returns a list of Inventory Adjustment Reasons used by your account. Pass next_cursor as start_cursor to continue paging. |
| `inventoryJournalEntries.create` | `fleetio.api.inventoryJournalEntries.create` | `write` | This endpoint provides the ability to adjust parts inventory. |
| `inventoryJournalEntries.get` | `fleetio.api.inventoryJournalEntries.get` | `read` | Retrieve the details of an existing Journal Entry. |
| `inventoryJournalEntries.list` | `fleetio.api.inventoryJournalEntries.list` | `read` | Returns a list of Inventory Journal Entries belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `issuePriorities.get` | `fleetio.api.issuePriorities.get` | `read` | Retrieve the details of an existing Issue Priority. |
| `issuePriorities.list` | `fleetio.api.issuePriorities.list` | `read` | Returns a list of Issue Priorities belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `issues.close` | `fleetio.api.issues.close` | `destructive` | Closes an Issue. :::info The Issue must be in a state that can transition to Closed status. Managing Issues :::. |
| `issues.create` | `fleetio.api.issues.create` | `write` | Creates a new Issue. |
| `issues.delete` | `fleetio.api.issues.delete` | `destructive` | Delete an Issue. |
| `issues.get` | `fleetio.api.issues.get` | `read` | Retrieve the details of an existing Issue. |
| `issues.list` | `fleetio.api.issues.list` | `read` | Returns a list of Issues belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `issues.reopen` | `fleetio.api.issues.reopen` | `destructive` | Reopens an Issue. :::info The Issue must be in a state that can transition to Open status. Managing Issues :::. |
| `issues.resolve` | `fleetio.api.issues.resolve` | `destructive` | Resolves an Issue. :::info The Issue must be in a state that can transition to Resolved status. Managing Issues :::. |
| `issues.update` | `fleetio.api.issues.update` | `write` | Update an Issue. |
| `labels.create` | `fleetio.api.labels.create` | `write` | Creates a new Label. |
| `labels.list` | `fleetio.api.labels.list` | `read` | Returns a list of Labels belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `meterEntries.create` | `fleetio.api.meterEntries.create` | `write` | Create a new Meter Entry. If you need to create many Meter Entries at once, use the Bulk API to avoid Rate Limiting errors. |
| `meterEntries.delete` | `fleetio.api.meterEntries.delete` | `destructive` | Delete a Meter Entry. |
| `meterEntries.get` | `fleetio.api.meterEntries.get` | `read` | Retrieve the details of a Meter Entry. |
| `meterEntries.list` | `fleetio.api.meterEntries.list` | `read` | List your Meter Entries. Pass next_cursor as start_cursor to continue paging. |
| `meterEntries.update` | `fleetio.api.meterEntries.update` | `write` | Update a Meter Entry. A Meter Entry created by a GPS device or a work order accepts only a change to `void`. |
| `motorPoolReservations.approve` | `fleetio.api.motorPoolReservations.approve` | `destructive` | Approve a Motor Pool Reservation, assigning it a Vehicle. Only valid while the reservation's `status` is `requested`. |
| `motorPoolReservations.cancel` | `fleetio.api.motorPoolReservations.cancel` | `destructive` | Cancel a Motor Pool Reservation. Valid while `status` is `requested` or `checked_out`, and while `status` is `approved` only if `drop_off_at` is still in the future. |
| `motorPoolReservations.checkOut` | `fleetio.api.motorPoolReservations.checkOut` | `destructive` | Check out a Motor Pool Reservation. Only valid while the reservation's `status` is `approved` and the vehicle is not checked out on another reservation. |
| `motorPoolReservations.complete` | `fleetio.api.motorPoolReservations.complete` | `destructive` | Complete a Motor Pool Reservation. Valid unconditionally while `status` is `returned`, and while `status` is `approved` or `checked_out` only once `drop_off_at` is present and in the past. |
| `motorPoolReservations.create` | `fleetio.api.motorPoolReservations.create` | `write` | Creates a new Motor Pool Reservation. |
| `motorPoolReservations.deny` | `fleetio.api.motorPoolReservations.deny` | `destructive` | Deny a Motor Pool Reservation. Only valid while the reservation's `status` is `requested`. |
| `motorPoolReservations.get` | `fleetio.api.motorPoolReservations.get` | `read` | Fetch a single Motor Pool Reservation. |
| `motorPoolReservations.list` | `fleetio.api.motorPoolReservations.list` | `read` | Returns a list of Motor Pool Reservations. Pass next_cursor as start_cursor to continue paging. |
| `motorPoolReservations.return` | `fleetio.api.motorPoolReservations.return` | `destructive` | Mark a Motor Pool Reservation's Vehicle as returned. Only valid while the reservation's `status` is `checked_out`. |
| `motorPoolReservations.update` | `fleetio.api.motorPoolReservations.update` | `destructive` | Updates an existing Motor Pool Reservation. The fields accepted depend on the reservation's current `status`: - `requested`: `motor_pool_id`, `vehicle_type_ids`, `reason_for_trip`, `pick_up_at`, `drop_off_at`, `custom_fields`. - `approved`: `reason_for_trip`, `vehicle_id`, `pick_up_at`, `drop_off_at`, `custom_fields`, `motor_pool_reservation_line_items_attributes`, `vehicle_assignment`. - `checked_out`, `returned`, or `completed`: the same fields as `approved`, except `vehicle_id` can no longer be changed. Fields outside the current status's set are silently ignored rather than raising an error. `denied` and `canceled` reservations cannot be updated at all. |
| `partLocationDetailInventorySets.list` | `fleetio.api.partLocationDetailInventorySets.list` | `read` | :::info Read more about Inventory Sets ::: This endpoint provides Part price breakdown for the requested quantity at the requested location based on the **Advanced Inventory Valuation** method. This endpoint should not be used if the account is using standard Static Pricing. The `added_at` value represents the date at which the inventory was added to the location. Pass next_cursor as start_cursor to continue paging. |
| `partLocationDetails.list` | `fleetio.api.partLocationDetails.list` | `read` | Returns a list of Part Location Details belonging to your account. Each record includes Part Location inventory details and the associated `Part` and `Part Location`. Pass next_cursor as start_cursor to continue paging. |
| `partLocations.list` | `fleetio.api.partLocations.list` | `read` | Returns a list of Part Locations set up in your account. Pass next_cursor as start_cursor to continue paging. |
| `parts.archive` | `fleetio.api.parts.archive` | `destructive` | Archive a Part. |
| `parts.create` | `fleetio.api.parts.create` | `write` | Creates a new Part. |
| `parts.delete` | `fleetio.api.parts.delete` | `destructive` | Delete a Part. |
| `parts.get` | `fleetio.api.parts.get` | `read` | Retrieve the details of an existing Part. |
| `parts.list` | `fleetio.api.parts.list` | `read` | Returns a list of Parts belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `parts.listArchived` | `fleetio.api.parts.listArchived` | `read` | List archived Parts. Pass next_cursor as start_cursor to continue paging. |
| `parts.restore` | `fleetio.api.parts.restore` | `destructive` | Restore a Part. |
| `parts.update` | `fleetio.api.parts.update` | `write` | Update a Part. |
| `paymentProfiles.list` | `fleetio.api.paymentProfiles.list` | `read` | Returns a list of Payment Profiles belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `places.create` | `fleetio.api.places.create` | `write` | Creates a new Place. |
| `places.delete` | `fleetio.api.places.delete` | `destructive` | Delete a Place. |
| `places.get` | `fleetio.api.places.get` | `read` | Retrieve the details of an existing Place. |
| `places.list` | `fleetio.api.places.list` | `read` | Returns a list of Places belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `places.update` | `fleetio.api.places.update` | `write` | Update a Place. |
| `purchaseDetails.delete` | `fleetio.api.purchaseDetails.delete` | `destructive` | Delete a Purchase Detail. |
| `purchaseDetails.get` | `fleetio.api.purchaseDetails.get` | `read` | Retrieve the details of an existing Purchase Detail. |
| `purchaseDetails.list` | `fleetio.api.purchaseDetails.list` | `read` | Returns a list of Purchase Details belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `purchaseOrderLineItems.create` | `fleetio.api.purchaseOrderLineItems.create` | `write` | Creates a new Line Item for the associated Purchase Order. |
| `purchaseOrderLineItems.delete` | `fleetio.api.purchaseOrderLineItems.delete` | `destructive` | Remove a Line Item from an associated Purchase Order. |
| `purchaseOrderLineItems.get` | `fleetio.api.purchaseOrderLineItems.get` | `read` | Get a Line Item for the associated Purchase Order. |
| `purchaseOrderLineItems.list` | `fleetio.api.purchaseOrderLineItems.list` | `read` | Returns a list of Line Items for the specified Purchase Order. Pass next_cursor as start_cursor to continue paging. |
| `purchaseOrderLineItems.update` | `fleetio.api.purchaseOrderLineItems.update` | `write` | Update a Line Item for the associated Purchase Order. |
| `purchaseOrders.approve` | `fleetio.api.purchaseOrders.approve` | `destructive` | Approve a Purchase Order. |
| `purchaseOrders.close` | `fleetio.api.purchaseOrders.close` | `destructive` | Close a Purchase Order. |
| `purchaseOrders.create` | `fleetio.api.purchaseOrders.create` | `destructive` | Creates a new Purchase Order. |
| `purchaseOrders.delete` | `fleetio.api.purchaseOrders.delete` | `destructive` | Delete a Purchase Order. |
| `purchaseOrders.get` | `fleetio.api.purchaseOrders.get` | `read` | Retrieve the details of an existing Purchase Order. |
| `purchaseOrders.list` | `fleetio.api.purchaseOrders.list` | `read` | Returns a list of Purchase Orders belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `purchaseOrders.purchase` | `fleetio.api.purchaseOrders.purchase` | `destructive` | Purchase a Purchase Order. |
| `purchaseOrders.reject` | `fleetio.api.purchaseOrders.reject` | `destructive` | Reject a Purchase Order. |
| `purchaseOrders.submitForApproval` | `fleetio.api.purchaseOrders.submitForApproval` | `destructive` | Submit a Purchase Order for Approval. |
| `purchaseOrders.undoPurchase` | `fleetio.api.purchaseOrders.undoPurchase` | `destructive` | Undo a Purchase Order Purchase. |
| `purchaseOrders.update` | `fleetio.api.purchaseOrders.update` | `destructive` | Update a Purchase Order. |
| `recordSets.list` | `fleetio.api.recordSets.list` | `read` | Returns every Record Set of the given type in your account. The response is not paginated. Use the returned `id` as a `*_record_set_id` in `account_membership_attributes` when you create or update a Contact. IDs are more stable than names when your Account has localization enabled, because `*_record_set_name` is matched in the language of the User who owns the API key. :::info Only account admins can list Record Sets. Other Users receive a `403`. :::. |
| `repairOrderNotificationPolicies.create` | `fleetio.api.repairOrderNotificationPolicies.create` | `write` | Creates a new Repair Order Notification Policy on a Payment Profile belonging to your account. In the Fleetio UI, this top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy. |
| `repairOrderNotificationPolicies.delete` | `fleetio.api.repairOrderNotificationPolicies.delete` | `destructive` | Deletes an existing Repair Order Notification Policy on your account. The all-vehicles policy cannot be deleted. |
| `repairOrderNotificationPolicies.get` | `fleetio.api.repairOrderNotificationPolicies.get` | `read` | Returns the full details for a single readable Repair Order Notification Policy on your account. In the Fleetio UI, this top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy. Nested `subscriptions` in this response are recipient-level records. Each nested subscription represents one recipient and that recipient's notification settings for this policy. |
| `repairOrderNotificationPolicies.list` | `fleetio.api.repairOrderNotificationPolicies.list` | `read` | Returns a paginated list of Repair Order Notification Policies for a Payment Profile belonging to your account. In the Fleetio UI, this top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy. This list response is intentionally lightweight. Use the show endpoint for full group and recipient details. Pass next_cursor as start_cursor to continue paging. |
| `repairOrderNotificationPolicies.update` | `fleetio.api.repairOrderNotificationPolicies.update` | `destructive` | Updates an existing Repair Order Notification Policy on your account. This endpoint updates the top-level policy configuration, even if the Fleetio UI refers to that configuration more broadly as a "subscription". Groups are updated by replacing the full `group_ids` set. Send the complete desired set of Group ids, or an empty array to remove all Groups. Subscription recipients are specified by `contact_id`. Contacts can only be added as recipients if they belong to the current account and have an associated User. Existing subscription settings can be updated by `id` alone without sending `contact_id` when the recipient is not changing. |
| `roles.create` | `fleetio.api.roles.create` | `write` | Creates a new Role. |
| `roles.delete` | `fleetio.api.roles.delete` | `destructive` | Delete a Role. Roles that are in use cannot be deleted and will return a 422 error. |
| `roles.get` | `fleetio.api.roles.get` | `read` | Retrieve the details of an existing Role. |
| `roles.list` | `fleetio.api.roles.list` | `read` | Returns a list of Roles belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `roles.update` | `fleetio.api.roles.update` | `write` | Update a Role. |
| `serviceEntries.create` | `fleetio.api.serviceEntries.create` | `write` | Creates a new Service Entry. |
| `serviceEntries.delete` | `fleetio.api.serviceEntries.delete` | `destructive` | Delete a Service Entry. |
| `serviceEntries.get` | `fleetio.api.serviceEntries.get` | `read` | Retrieve the details of an existing Service Entry. |
| `serviceEntries.list` | `fleetio.api.serviceEntries.list` | `read` | Returns a list of Service Entries belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `serviceEntries.update` | `fleetio.api.serviceEntries.update` | `write` | Update a Service Entry. |
| `serviceEntryLineItem.create` | `fleetio.api.serviceEntryLineItem.create` | `write` | Creates a new Service Entry Line Item. |
| `serviceEntryLineItems.delete` | `fleetio.api.serviceEntryLineItems.delete` | `destructive` | Delete a Service Entry Line Item. |
| `serviceEntryLineItems.get` | `fleetio.api.serviceEntryLineItems.get` | `read` | Retrieve the details of an existing Service Entry Line Item. |
| `serviceEntryLineItems.list` | `fleetio.api.serviceEntryLineItems.list` | `read` | Returns a list of Line Items for a given Service Entry. Pass next_cursor as start_cursor to continue paging. |
| `serviceEntryLineItems.update` | `fleetio.api.serviceEntryLineItems.update` | `write` | Update a Service Entry. |
| `serviceReminders.create` | `fleetio.api.serviceReminders.create` | `write` | Creates a new Service Reminder. |
| `serviceReminders.delete` | `fleetio.api.serviceReminders.delete` | `destructive` | Delete a Service Reminder. |
| `serviceReminders.get` | `fleetio.api.serviceReminders.get` | `read` | Retrieve the details of an existing Service Reminder. |
| `serviceReminders.list` | `fleetio.api.serviceReminders.list` | `read` | Returns a list of Service Reminders belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `serviceReminders.update` | `fleetio.api.serviceReminders.update` | `write` | Update a Service Reminder. |
| `serviceTasks.create` | `fleetio.api.serviceTasks.create` | `write` | Creates a new Service Task. |
| `serviceTasks.delete` | `fleetio.api.serviceTasks.delete` | `destructive` | Delete a Service Task. |
| `serviceTasks.get` | `fleetio.api.serviceTasks.get` | `read` | Retrieve the details of an existing Service Task. |
| `serviceTasks.list` | `fleetio.api.serviceTasks.list` | `read` | Returns a list of Service Tasks belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `serviceTasks.update` | `fleetio.api.serviceTasks.update` | `write` | Update a Service Task. |
| `submittedInspectionForms.delete` | `fleetio.api.submittedInspectionForms.delete` | `destructive` | Delete a Submitted Inspection Form. |
| `submittedInspectionForms.get` | `fleetio.api.submittedInspectionForms.get` | `read` | Retrieve the details of an existing Submitted Inspection Form. :::info Submitting inspection forms through the API is not currently supported. :::. |
| `submittedInspectionForms.list` | `fleetio.api.submittedInspectionForms.list` | `read` | Returns a list of submitted inspection forms. :::info Submitting inspection forms through the API is not currently supported. :::. Pass next_cursor as start_cursor to continue paging. |
| `tires.create` | `fleetio.api.tires.create` | `write` | Creates a new Tire Returns 422 when the tire position is on an archived vehicle. |
| `tires.get` | `fleetio.api.tires.get` | `read` | Retrieve the details of an existing Tire. |
| `tires.list` | `fleetio.api.tires.list` | `read` | Returns a list of Tires. Pass next_cursor as start_cursor to continue paging. |
| `tires.update` | `fleetio.api.tires.update` | `write` | Updates a Tire Returns 422 when the tire moves onto an archived vehicle. |
| `users.getCurrent` | `fleetio.api.users.getCurrent` | `read` | Retrieves the User who owns the credentials used to make the request. Call it to confirm that an API key or OAuth token is valid and to learn which User it acts as. :::info When authenticating with an API key, you must also pass the `Account-Token` header for an Account the User belongs to, and that Account must have API access. A request with a missing or unknown `Account-Token` answers `401`, so a `200` confirms that the key and the Account work together. Use List Accounts to find the Accounts a key can reach without an `Account-Token`. :::. |
| `vehicle.listFuelEntries` | `fleetio.api.vehicle.listFuelEntries` | `read` | List a Vehicle's Fuel Entries. Pass next_cursor as start_cursor to continue paging. |
| `vehicleAssignments.create` | `fleetio.api.vehicleAssignments.create` | `destructive` | Creates a new Vehicle Assignment. |
| `vehicleAssignments.delete` | `fleetio.api.vehicleAssignments.delete` | `destructive` | Delete a Vehicle Assignment. |
| `vehicleAssignments.get` | `fleetio.api.vehicleAssignments.get` | `read` | Retrieve the details of an existing Vehicle Assignment. |
| `vehicleAssignments.list` | `fleetio.api.vehicleAssignments.list` | `read` | Returns a list of vehicle assignments. Pass next_cursor as start_cursor to continue paging. |
| `vehicleAssignments.unassign` | `fleetio.api.vehicleAssignments.unassign` | `destructive` | Immediately End a Vehicle Assignment. |
| `vehicleAssignments.update` | `fleetio.api.vehicleAssignments.update` | `destructive` | Update a Vehicle Assignment. |
| `vehicleRenewalReminders.create` | `fleetio.api.vehicleRenewalReminders.create` | `write` | Creates a new Vehicle Renewal Reminder. |
| `vehicleRenewalReminders.delete` | `fleetio.api.vehicleRenewalReminders.delete` | `destructive` | Delete a Vehicle Renewal Reminder. |
| `vehicleRenewalReminders.get` | `fleetio.api.vehicleRenewalReminders.get` | `read` | Retrieve the details of a Vehicle Renewal Reminder. |
| `vehicleRenewalReminders.list` | `fleetio.api.vehicleRenewalReminders.list` | `read` | Returns a list of your Vehicle Renewal Reminders. Pass next_cursor as start_cursor to continue paging. |
| `vehicleRenewalReminders.update` | `fleetio.api.vehicleRenewalReminders.update` | `write` | Update a Vehicle Renewal Reminder. |
| `vehicleRenewalTypes.create` | `fleetio.api.vehicleRenewalTypes.create` | `write` | Creates a new Vehicle Renewal Type. |
| `vehicleRenewalTypes.delete` | `fleetio.api.vehicleRenewalTypes.delete` | `destructive` | Delete a Vehicle Renewal Type. |
| `vehicleRenewalTypes.get` | `fleetio.api.vehicleRenewalTypes.get` | `read` | Retrieve the details of an existing Vehicle Renewal Type. |
| `vehicleRenewalTypes.list` | `fleetio.api.vehicleRenewalTypes.list` | `read` | Returns a list of Vehicle Renewal Types belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `vehicleRenewalTypes.update` | `fleetio.api.vehicleRenewalTypes.update` | `write` | Update a Vehicle Renewal Type. |
| `vehicles.archive` | `fleetio.api.vehicles.archive` | `destructive` | Archive a Vehicle. Returns 422 when the Vehicle cannot be archived, for example when it has active Work Orders. |
| `vehicles.create` | `fleetio.api.vehicles.create` | `write` | Creates a new vehicle. If you need to create many vehicles at once, use the Bulk API to avoid Rate Limiting errors. |
| `vehicles.delete` | `fleetio.api.vehicles.delete` | `destructive` | Delete a Vehicle. Archived Vehicles can be deleted. Returns 422 when the Vehicle has Auto Integrate repair orders, or is on a warranty claim that is not Pending or Not Claimed (`errors.base` names the claim). |
| `vehicles.get` | `fleetio.api.vehicles.get` | `read` | Retrieve the details of an existing Vehicle. |
| `vehicles.getCurrentAssignment` | `fleetio.api.vehicles.getCurrentAssignment` | `read` | Retrieve the vehicle's current assignment. |
| `vehicles.getPurchaseDetails` | `fleetio.api.vehicles.getPurchaseDetails` | `read` | Retrieve the details of a Vehicle's Purchase Detail. |
| `vehicles.list` | `fleetio.api.vehicles.list` | `read` | Returns a list of vehicles excluding archived. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.listArchived` | `fleetio.api.vehicles.listArchived` | `read` | Returns a list of archived vehicles. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.listLinkedVehicles` | `fleetio.api.vehicles.listLinkedVehicles` | `read` | List the Vehicle's Linked Vehicles. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.listMeterEntries` | `fleetio.api.vehicles.listMeterEntries` | `read` | List a Vehicle's Meter Entries. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.listServiceEntries` | `fleetio.api.vehicles.listServiceEntries` | `read` | List a Vehicle's Service Entries. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.listVehicleAssignments` | `fleetio.api.vehicles.listVehicleAssignments` | `read` | List the Vehicle's assignments. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.restore` | `fleetio.api.vehicles.restore` | `destructive` | Restore a Vehicle. |
| `vehicles.search` | `fleetio.api.vehicles.search` | `read` | Returns a list of vehicles excluding archived. Matches behavior of `List` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.searchArchived` | `fleetio.api.vehicles.searchArchived` | `read` | Returns a list of archived vehicles. Matches behavior of `Archived` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging. |
| `vehicles.update` | `fleetio.api.vehicles.update` | `write` | Update a Vehicle. If you need to update many Vehicles at once, use the Bulk API to avoid Rate Limiting errors. |
| `vehiclesIssues.list` | `fleetio.api.vehiclesIssues.list` | `read` | Returns a list of Issues associated with a Vehicle. Pass next_cursor as start_cursor to continue paging. |
| `vehiclesLocationEntries.create` | `fleetio.api.vehiclesLocationEntries.create` | `write` | Create a new LocationEntry. If you need to create many Location Entries at once, use the Bulk API to avoid Rate Limiting errors. |
| `vehiclesLocationEntries.delete` | `fleetio.api.vehiclesLocationEntries.delete` | `destructive` | Delete a Location Entry. |
| `vehiclesLocationEntries.get` | `fleetio.api.vehiclesLocationEntries.get` | `read` | Retrieve the details of a LocationEntry. |
| `vehiclesLocationEntries.list` | `fleetio.api.vehiclesLocationEntries.list` | `read` | Returns a list of your Location Entries. Pass next_cursor as start_cursor to continue paging. |
| `vehiclesLocationEntries.update` | `fleetio.api.vehiclesLocationEntries.update` | `write` | Updates an existing LocationEntry. |
| `vehicleStatusChanges.list` | `fleetio.api.vehicleStatusChanges.list` | `read` | Returns a list of Vehicle Status Changes. Pass next_cursor as start_cursor to continue paging. |
| `vehicleStatuses.create` | `fleetio.api.vehicleStatuses.create` | `write` | Creates a new Vehicle Status. |
| `vehicleStatuses.delete` | `fleetio.api.vehicleStatuses.delete` | `destructive` | Delete a Vehicle Status. |
| `vehicleStatuses.get` | `fleetio.api.vehicleStatuses.get` | `read` | Retrieve the details of an existing Vehicle Status. |
| `vehicleStatuses.list` | `fleetio.api.vehicleStatuses.list` | `read` | Returns a list of Vehicle Statuses belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `vehicleStatuses.update` | `fleetio.api.vehicleStatuses.update` | `write` | Update a Vehicle Status. |
| `vehicleTypes.create` | `fleetio.api.vehicleTypes.create` | `write` | Creates a new Vehicle Type. |
| `vehicleTypes.delete` | `fleetio.api.vehicleTypes.delete` | `destructive` | Delete a Vehicle Type. |
| `vehicleTypes.get` | `fleetio.api.vehicleTypes.get` | `read` | Retrieve the details of an existing Vehicle Type. |
| `vehicleTypes.list` | `fleetio.api.vehicleTypes.list` | `read` | Returns a list of Vehicle Types belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `vehicleTypes.update` | `fleetio.api.vehicleTypes.update` | `write` | Update a Vehicle Type. |
| `vehicleWarranties.create` | `fleetio.api.vehicleWarranties.create` | `write` | Creates a new Warranty on the Vehicle in the path. A start reading on either the primary meter (`start_primary_meter`) or the secondary meter (`start_secondary_meter`) is required. |
| `vehicleWarranties.delete` | `fleetio.api.vehicleWarranties.delete` | `destructive` | Delete a Warranty. |
| `vehicleWarranties.get` | `fleetio.api.vehicleWarranties.get` | `read` | Retrieve the details of a Warranty. |
| `vehicleWarranties.list` | `fleetio.api.vehicleWarranties.list` | `read` | Returns a list of the Warranties recorded for a Vehicle. Pass next_cursor as start_cursor to continue paging. |
| `vehicleWarranties.update` | `fleetio.api.vehicleWarranties.update` | `write` | Updates an existing Warranty on the Vehicle in the path. |
| `vendors.archive` | `fleetio.api.vendors.archive` | `destructive` | Archive a Vendor. |
| `vendors.create` | `fleetio.api.vendors.create` | `write` | Creates a new Vendor. |
| `vendors.delete` | `fleetio.api.vendors.delete` | `destructive` | Delete a Vendor. |
| `vendors.get` | `fleetio.api.vendors.get` | `read` | Retrieve the details of an existing Vendor. |
| `vendors.list` | `fleetio.api.vendors.list` | `read` | Returns a list of Vendors belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `vendors.listArchived` | `fleetio.api.vendors.listArchived` | `read` | List archived Vendors. Pass next_cursor as start_cursor to continue paging. |
| `vendors.restore` | `fleetio.api.vendors.restore` | `destructive` | Restore a Vendor. |
| `vendors.update` | `fleetio.api.vendors.update` | `write` | Update a Vendor. |
| `vmrsReasonForRepairs.list` | `fleetio.api.vmrsReasonForRepairs.list` | `read` | Returns a list of VMRS Reason for Repairs belonging to your account. |
| `watchers.list` | `fleetio.api.watchers.list` | `read` | Returns a list of Watchers as an array of Contact objects for a given Watchable type and ID. The ID should be that of the Watchable type being queried. Pass next_cursor as start_cursor to continue paging. |
| `watchers.search` | `fleetio.api.watchers.search` | `read` | Returns a list of Watchers as an array of Contact objects for a given Watchable type and ID. The ID should be that of the Watchable type being queried. Matches behavior of `List` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging. |
| `watchers.unwatch` | `fleetio.api.watchers.unwatch` | `write` | The sender of this request will be removed from the Watchers of the record that is associated with the given Watchable type and ID. The ID should be that of the Watchable type being queried. |
| `watchers.watch` | `fleetio.api.watchers.watch` | `write` | The sender of this request will be added to the Watchers of the record that is associated with the given Watchable type and ID. The ID should be that of the Watchable type being queried. |
| `webhookEvents.get` | `fleetio.api.webhookEvents.get` | `read` | Retrieve the details of an existing Webhook Event. |
| `webhookEvents.list` | `fleetio.api.webhookEvents.list` | `read` | Returns a list of Webhook events belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `webhooks.create` | `fleetio.api.webhooks.create` | `destructive` | Creates a new Webhook. |
| `webhooks.delete` | `fleetio.api.webhooks.delete` | `destructive` | Delete a Webhook. |
| `webhooks.get` | `fleetio.api.webhooks.get` | `read` | Retrieve the details of an existing Webhook. |
| `webhooks.list` | `fleetio.api.webhooks.list` | `read` | Returns a list of Webhooks belonging to your account. Pass next_cursor as start_cursor to continue paging. |
| `webhooks.update` | `fleetio.api.webhooks.update` | `destructive` | Update a Webhook. |
| `workOrderLineItem.create` | `fleetio.api.workOrderLineItem.create` | `write` | Creates a new Work Order Line Item. |
| `workOrderLineItems.delete` | `fleetio.api.workOrderLineItems.delete` | `destructive` | Delete a Work Order Line Item. |
| `workOrderLineItems.get` | `fleetio.api.workOrderLineItems.get` | `read` | Retrieve the details of an existing Work Order Line Item. |
| `workOrderLineItems.list` | `fleetio.api.workOrderLineItems.list` | `read` | Returns a list of Line Items for a given Work Order. Pass next_cursor as start_cursor to continue paging. |
| `workOrderLineItems.update` | `fleetio.api.workOrderLineItems.update` | `destructive` | Update a Work Order Line Item. To delete one of its sub line items, send it in `work_order_sub_line_items_attributes` with its `id`, its `item_type` (`Part` or `Contact`), and `_destroy` set to `true`. |
| `workOrders.create` | `fleetio.api.workOrders.create` | `destructive` | Creates a new work order. |
| `workOrders.delete` | `fleetio.api.workOrders.delete` | `destructive` | Delete a Work Order Returns 422 when the Work Order is on a warranty claim that is not Pending or Not Claimed; `errors.base` names the claim. |
| `workOrders.get` | `fleetio.api.workOrders.get` | `read` | Retrieve the details of an existing Work Order. |
| `workOrders.list` | `fleetio.api.workOrders.list` | `read` | Returns a list of work orders. Pass next_cursor as start_cursor to continue paging. |
| `workOrders.update` | `fleetio.api.workOrders.update` | `destructive` | Update a Work Order Returns 422 when a line item removed with `_destroy` is on a warranty claim that is not Pending, Returned or Not Claimed; `errors.base` gives the reason. |
| `workOrderStatuses.get` | `fleetio.api.workOrderStatuses.get` | `read` | Retrieve the details of an existing Work Order Status. |
| `workOrderStatuses.list` | `fleetio.api.workOrderStatuses.list` | `read` | Returns a list of Work Order Statuses belonging to your account. Pass next_cursor as start_cursor to continue paging. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fleetio

## License

Apache-2.0
