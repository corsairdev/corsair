# @corsair-dev/keap

Work with Keap contacts, companies, tags, emails, automations, orders, subscriptions, deals and REST hooks (480 operations).

## Install

```bash
pnpm add @corsair-dev/keap
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `affiliates.assignProductCommissionProgram` | `keap.api.affiliates.assignProductCommissionProgram` | `write` | Assigns a Product Commission Program to a Product. |
| `affiliates.assignSubscriptionCommissionProgram` | `keap.api.affiliates.assignSubscriptionCommissionProgram` | `write` | Assigns a Subscription Commission Program to a Subscription. |
| `affiliates.assignToProgram` | `keap.api.affiliates.assignToProgram` | `write` | Assigns an Affiliate to Commission Program. |
| `affiliates.create` | `keap.api.affiliates.create` | `destructive` | Creates a single Affiliate. An affiliate signs in to the affiliate portal with the `password` set here. |
| `affiliates.createCommissionProgram` | `keap.api.affiliates.createCommissionProgram` | `write` | Creates an Affiliate Commission Program. |
| `affiliates.createCommissionProgramResource` | `keap.api.affiliates.createCommissionProgramResource` | `write` | Creates a resource for a commission program. |
| `affiliates.createCustomField` | `keap.api.affiliates.createCustomField` | `write` | Creates a single Affiliate Custom Field. |
| `affiliates.createCustomFieldGroup` | `keap.api.affiliates.createCustomFieldGroup` | `write` | Creates a new custom field group for the Affiliate record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. |
| `affiliates.createCustomFieldTab` | `keap.api.affiliates.createCustomFieldTab` | `write` | Creates a new custom field tab for the Affiliate record type. |
| `affiliates.createDefaultCommissionProgram` | `keap.api.affiliates.createDefaultCommissionProgram` | `destructive` | Creates a Default Commission Program. Sets what affiliates earn on every later sale under the program. |
| `affiliates.createRedirectLink` | `keap.api.affiliates.createRedirectLink` | `write` | Creates a single Affiliate Link. |
| `affiliates.delete` | `keap.api.affiliates.delete` | `destructive` | Deletes the specified Affiliate. |
| `affiliates.deleteCommissionProgram` | `keap.api.affiliates.deleteCommissionProgram` | `destructive` | Deletes a Commission Program. |
| `affiliates.deleteCommissionProgramResource` | `keap.api.affiliates.deleteCommissionProgramResource` | `destructive` | Removes a resource from a commission program. |
| `affiliates.deleteCustomField` | `keap.api.affiliates.deleteCustomField` | `destructive` | Deletes a Custom Field from Affiliate. |
| `affiliates.deleteCustomFieldGroup` | `keap.api.affiliates.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. |
| `affiliates.deleteCustomFieldTab` | `keap.api.affiliates.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. |
| `affiliates.deleteRedirectLink` | `keap.api.affiliates.deleteRedirectLink` | `destructive` | Deletes an Affiliate Link. |
| `affiliates.get` | `keap.api.affiliates.get` | `read` | Retrieves a single Affiliate. |
| `affiliates.getCommissionProgram` | `keap.api.affiliates.getCommissionProgram` | `read` | Retrieves a single Commission Program. |
| `affiliates.getCommissionTotal` | `keap.api.affiliates.getCommissionTotal` | `read` | Get the Affiliate Commission Earned and View LedgerURl for portal. |
| `affiliates.getCustomFieldGroup` | `keap.api.affiliates.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Affiliate record type. |
| `affiliates.getCustomFieldTab` | `keap.api.affiliates.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Affiliate record type. |
| `affiliates.getModel` | `keap.api.affiliates.getModel` | `read` | Get the custom fields and optional properties for the Affiliate object. |
| `affiliates.getRedirectLink` | `keap.api.affiliates.getRedirectLink` | `read` | Retrieves information about a single Affiliate Link. |
| `affiliates.list` | `keap.api.affiliates.list` | `read` | Retrieves a list of Affiliates. |
| `affiliates.listClawbacks` | `keap.api.affiliates.listClawbacks` | `read` | Retrieves a list of all affiliate clawbacks. |
| `affiliates.listCommissionProgramResources` | `keap.api.affiliates.listCommissionProgramResources` | `read` | Retrieves resources for a commission program. |
| `affiliates.listCommissionPrograms` | `keap.api.affiliates.listCommissionPrograms` | `read` | Retrieves a list of Affiliate Commission Programs. |
| `affiliates.listCommissions` | `keap.api.affiliates.listCommissions` | `read` | Retrieve a list of Affiliate's Commissions. |
| `affiliates.listCustomFieldGroups` | `keap.api.affiliates.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Affiliate record type. Optionally filter by tab_id to scope to a specific tab. |
| `affiliates.listCustomFieldTabs` | `keap.api.affiliates.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Affiliate record type. |
| `affiliates.listPayments` | `keap.api.affiliates.listPayments` | `read` | Retrieves a list of affiliate payments. |
| `affiliates.listRedirectLinks` | `keap.api.affiliates.listRedirectLinks` | `read` | Retrieves a list of Affiliate Links. |
| `affiliates.listReferrals` | `keap.api.affiliates.listReferrals` | `read` | Retrieves all referrals belonging to the given affiliate. |
| `affiliates.listSummaries` | `keap.api.affiliates.listSummaries` | `read` | Retrieves a list of Affiliate Summaries. |
| `affiliates.removeFromProgram` | `keap.api.affiliates.removeFromProgram` | `write` | Removes an Affiliate from a Commission Program. |
| `affiliates.removeProductCommission` | `keap.api.affiliates.removeProductCommission` | `write` | Removes a Product from a Commission Program. |
| `affiliates.removeSubscriptionCommission` | `keap.api.affiliates.removeSubscriptionCommission` | `write` | Removes a Subscription from a Commission Program. |
| `affiliates.update` | `keap.api.affiliates.update` | `destructive` | Updates a single Affiliate. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Can change the affiliate's portal password and status. |
| `affiliates.updateCommissionProgram` | `keap.api.affiliates.updateCommissionProgram` | `write` | Updates the properties of an Affiliate Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `affiliates.updateCommissionProgramResource` | `keap.api.affiliates.updateCommissionProgramResource` | `destructive` | Updates a resource for a commission program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). It replaces the resource's program list: programs left out of `commission_program_ids` are taken off it when that field is in `update_mask`. |
| `affiliates.updateCustomField` | `keap.api.affiliates.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Affiliate object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `affiliates.updateCustomFieldGroup` | `keap.api.affiliates.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `affiliates.updateCustomFieldTab` | `keap.api.affiliates.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `affiliates.updateDefaultCommissionProgram` | `keap.api.affiliates.updateDefaultCommissionProgram` | `destructive` | Updates a Default Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Changes what affiliates earn on every later sale under the program. |
| `affiliates.updateProductCommissionProgram` | `keap.api.affiliates.updateProductCommissionProgram` | `write` | Updates a Product Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `affiliates.updateRedirectLink` | `keap.api.affiliates.updateRedirectLink` | `write` | Updates an Affiliate Link. |
| `affiliates.updateSubscriptionCommissionProgram` | `keap.api.affiliates.updateSubscriptionCommissionProgram` | `write` | Updates a Subscription Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `appointments.create` | `keap.api.appointments.create` | `write` | Creates a new appointment as the authenticated user. |
| `appointments.createCustomField` | `keap.api.appointments.createCustomField` | `write` | Adds a custom field of the specified type and options to the Appointment object. |
| `appointments.delete` | `keap.api.appointments.delete` | `destructive` | Deletes the specified appointment. |
| `appointments.get` | `keap.api.appointments.get` | `read` | Retrieves a specific appointment with respect to user permissions. The authenticated user will need the "can view all records" permission for Task/Appt/Notes. |
| `appointments.getModel` | `keap.api.appointments.getModel` | `read` | Get the custom fields for the Appointment object. |
| `appointments.list` | `keap.api.appointments.list` | `read` | Retrieves all appointments for the authenticated user. |
| `appointments.replace` | `keap.api.appointments.replace` | `write` | Replaces all values of a given appointment. Fields left out are cleared. |
| `appointments.update` | `keap.api.appointments.update` | `write` | Updates the provided values of a given appointment. |
| `automationCategories.create` | `keap.api.automationCategories.create` | `write` | Creates a single automation category. |
| `automationCategories.delete` | `keap.api.automationCategories.delete` | `destructive` | Deletes one or more automation categories based on the request parameters. |
| `automationCategories.list` | `keap.api.automationCategories.list` | `read` | Retrieves a list of automation categories. |
| `automationCategories.update` | `keap.api.automationCategories.update` | `write` | Updates part of a single automation category. |
| `automations.achieveGoal` | `keap.api.automations.achieveGoal` | `destructive` | Achieves a goal in an automation for a contact. The contact moves on to the sequences after the goal, which can send automated emails. |
| `automations.addContactsToSequence` | `keap.api.automations.addContactsToSequence` | `destructive` | Adds a list of contacts to an automation sequence Response contains a map of the provided list of Contact Ids and their individual result. Each contact starts the sequence, which runs its automated emails and steps. |
| `automations.assignCategories` | `keap.api.automations.assignCategories` | `write` | Bulk updates the categories of one or more automations. |
| `automations.bulkUnpublish` | `keap.api.automations.bulkUnpublish` | `destructive` | Bulk unpublish one or more automations. The automations stop running for every contact; the API cannot publish them again. |
| `automations.delete` | `keap.api.automations.delete` | `destructive` | Deletes the automations named in `automation_ids`. |
| `automations.get` | `keap.api.automations.get` | `read` | Retrieves a single automation. |
| `automations.list` | `keap.api.automations.list` | `read` | Retrieves a list of automations. |
| `automations.listIds` | `keap.api.automations.listIds` | `read` | Retrieves a list of automations IDs. |
| `automations.unpublish` | `keap.api.automations.unpublish` | `destructive` | Unpublishes a single automation. The automation stops running for every contact; the API cannot publish it again. |
| `businessProfile.get` | `keap.api.businessProfile.get` | `read` | Retrieves Business Profile information. |
| `businessProfile.update` | `keap.api.businessProfile.update` | `destructive` | Updates Business Profile information. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). The business name, address and logo appear on every email, invoice and form sent after the change. |
| `campaigns.addContactsToSequence` | `keap.api.campaigns.addContactsToSequence` | `destructive` | Adds a list of contacts to a campaign sequence Response contains a map of the provided list of Contact Ids related to their individual result. Each contact starts the sequence, which runs its automated emails and steps. |
| `campaigns.get` | `keap.api.campaigns.get` | `read` | Retrieves a single campaign. |
| `campaigns.list` | `keap.api.campaigns.list` | `read` | Retrieves a list of campaigns for the authenticated user. |
| `campaigns.listGoals` | `keap.api.campaigns.listGoals` | `read` | Retrieves a list of Goals (published) for a Campaign. |
| `campaigns.listSequences` | `keap.api.campaigns.listSequences` | `read` | Retrieves a list of Sequences (published) for a Campaign. |
| `campaigns.removeContactsFromSequence` | `keap.api.campaigns.removeContactsFromSequence` | `write` | Removes a list of contacts from a campaign sequence Response contains a map of the provided list of Contact Ids related to their individual result. |
| `companies.applyTag` | `keap.api.companies.applyTag` | `write` | Applies a Tag to a Company. |
| `companies.create` | `keap.api.companies.create` | `destructive` | Creates a new Company.`country_code` is required if `region` is specified. Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. `is_opt_in` and `email_opt_status` set the same. |
| `companies.createCustomField` | `keap.api.companies.createCustomField` | `write` | Creates a custom field of the specified type and options to the Company object. |
| `companies.createCustomFieldGroup` | `keap.api.companies.createCustomFieldGroup` | `write` | Creates a new custom field group for the Company record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. |
| `companies.createCustomFieldTab` | `keap.api.companies.createCustomFieldTab` | `write` | Creates a new custom field tab for the Company record type. |
| `companies.delete` | `keap.api.companies.delete` | `destructive` | Deletes the specified Company. |
| `companies.deleteCustomField` | `keap.api.companies.deleteCustomField` | `destructive` | Deletes a custom field from the company model. |
| `companies.deleteCustomFieldGroup` | `keap.api.companies.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. |
| `companies.deleteCustomFieldTab` | `keap.api.companies.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. |
| `companies.get` | `keap.api.companies.get` | `read` | Retrieves a single Company. |
| `companies.getCustomFieldGroup` | `keap.api.companies.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Company record type. |
| `companies.getCustomFieldTab` | `keap.api.companies.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Company record type. |
| `companies.getModel` | `keap.api.companies.getModel` | `read` | Get the custom fields for the Company object. |
| `companies.list` | `keap.api.companies.list` | `read` | Retrieves a list of all Companies. |
| `companies.listCustomFieldGroups` | `keap.api.companies.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Company record type. Optionally filter by tab_id to scope to a specific tab. |
| `companies.listCustomFieldTabs` | `keap.api.companies.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Company record type. |
| `companies.listTags` | `keap.api.companies.listTags` | `read` | Retrieves a list of tags applied to the specified Company. |
| `companies.removeTag` | `keap.api.companies.removeTag` | `destructive` | Remove a Tag from a Company. |
| `companies.update` | `keap.api.companies.update` | `destructive` | Updates a Company with the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. `is_opt_in` and `email_opt_status` set the same. |
| `companies.updateCustomField` | `keap.api.companies.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Company object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `companies.updateCustomFieldGroup` | `keap.api.companies.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `companies.updateCustomFieldTab` | `keap.api.companies.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `contacts.addUtm` | `keap.api.contacts.addUtm` | `write` | Inserts UTMs for the contact specified by the contactId. The authenticated user must have permission to modify the contact utm info. |
| `contacts.create` | `keap.api.contacts.create` | `destructive` | Creates a new Contact. *Note:* Contact must contain at least one item in `email_addresses`, `phone_numbers`, or `addresses` and `country_code` is required if `region` is specified. Optionally accepts a `duplicate_option` query parameter which performs duplicate checking by one of the following options: `Email`, `EmailAndName`, `EmailAndNameAndCompany`. If a match is found using the option provided, the existing contact will be updated. If an existing contact was not found using the `duplicate_option` provided, a new contact record will be created. When `duplicate_option` is not specified, a new contact is always created. Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. |
| `contacts.createCustomField` | `keap.api.contacts.createCustomField` | `write` | Creates a custom field of the specified type and options to the Contact object. |
| `contacts.createCustomFieldGroup` | `keap.api.contacts.createCustomFieldGroup` | `write` | Creates a new custom field group for the Contact record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. |
| `contacts.createCustomFieldTab` | `keap.api.contacts.createCustomFieldTab` | `write` | Creates a new custom field tab for the Contact record type. |
| `contacts.createLinkType` | `keap.api.contacts.createLinkType` | `write` | Creates a new type of Contact Link. |
| `contacts.createNote` | `keap.api.contacts.createNote` | `write` | Creates a note on a contact, with a title or type and its text. |
| `contacts.deactivatePaymentMethod` | `keap.api.contacts.deactivatePaymentMethod` | `destructive` | Deactivate the specified payment method. The contact's saved card can no longer be charged. |
| `contacts.delete` | `keap.api.contacts.delete` | `destructive` | Deletes the specified Contact. |
| `contacts.deleteCustomField` | `keap.api.contacts.deleteCustomField` | `destructive` | Deletes a custom field from the Contacts model. |
| `contacts.deleteCustomFieldGroup` | `keap.api.contacts.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. |
| `contacts.deleteCustomFieldTab` | `keap.api.contacts.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. |
| `contacts.deleteLinkType` | `keap.api.contacts.deleteLinkType` | `destructive` | Deletes the specified Contact Link type. The Link type cannot be deleted if it is currently applied to any Linked Contacts. |
| `contacts.deleteNote` | `keap.api.contacts.deleteNote` | `destructive` | Deletes the specified Note. |
| `contacts.deletePaymentMethod` | `keap.api.contacts.deletePaymentMethod` | `destructive` | Deletes the specified payment method. |
| `contacts.get` | `keap.api.contacts.get` | `read` | Retrieves a single Contact. |
| `contacts.getCustomFieldGroup` | `keap.api.contacts.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Contact record type. |
| `contacts.getCustomFieldTab` | `keap.api.contacts.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Contact record type. |
| `contacts.getLeadScore` | `keap.api.contacts.getLeadScore` | `read` | Retrieves information about the Lead Score of a Contact. |
| `contacts.getModel` | `keap.api.contacts.getModel` | `read` | Get the custom fields and optional properties for the Contact object. |
| `contacts.getNote` | `keap.api.contacts.getNote` | `read` | Retrieves the specified Note. |
| `contacts.link` | `keap.api.contacts.link` | `write` | Links two Contacts together using the provided Link type. |
| `contacts.list` | `keap.api.contacts.list` | `read` | Retrieves a list of Contacts. |
| `contacts.listCustomFieldGroups` | `keap.api.contacts.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Contact record type. Optionally filter by tab_id to scope to a specific tab. |
| `contacts.listCustomFieldTabs` | `keap.api.contacts.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Contact record type. |
| `contacts.listLinks` | `keap.api.contacts.listLinks` | `read` | Retrieves a list of Linked Contacts for a given Contact. |
| `contacts.listLinkTypes` | `keap.api.contacts.listLinkTypes` | `read` | Retrieves a list of Contact Link types. |
| `contacts.listNotes` | `keap.api.contacts.listNotes` | `read` | Retrieves a list of Notes for a given contact. |
| `contacts.listPaymentMethods` | `keap.api.contacts.listPaymentMethods` | `read` | Retrieves a list of Contact Payment Methods. |
| `contacts.listTagAssociations` | `keap.api.contacts.listTagAssociations` | `read` | Bulk-retrieves tag-contact associations across multiple contacts in a single request. Use the `-` wildcard in place of a single contact id and pass the contact IDs in the `filter`. Returns lightweight association tuples (`contact_id`, `tag_id`, `applied_at`) — not full contact or tag entities. Results are cursor-paginated via `page_token`. **Filters** (`filter=key==value`, semicolon-separated; `contact_ids` is required): - `contact_ids` — **required**; comma-separated contact IDs, max 100 (e.g. `contact_ids==1,2,3`) - `since_applied_time` — optional; ISO-8601 datetime; associations applied at/after this time - `until_applied_time` — optional; ISO-8601 datetime; associations applied at/before this time Results are scoped to the contacts the caller is permitted to see. Example: `GET /rest/v2/contacts/-/tags?filter=contact_ids==1,2,3;since_applied_time==2024-06-01T00:00:00Z`. |
| `contacts.listTags` | `keap.api.contacts.listTags` | `read` | Retrieves a list of tags applied to the specified Contact. |
| `contacts.merge` | `keap.api.contacts.merge` | `destructive` | Merges two Contacts together. The duplicate contact will be merged into the primary contact. The duplicate contact is merged into the primary one and cannot be split again. |
| `contacts.unlink` | `keap.api.contacts.unlink` | `write` | Deletes Link between two Contacts. |
| `contacts.update` | `keap.api.contacts.update` | `destructive` | Updates a Contact. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. |
| `contacts.updateCustomFieldGroup` | `keap.api.contacts.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `contacts.updateCustomFieldTab` | `keap.api.contacts.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `contacts.updateLinkType` | `keap.api.contacts.updateLinkType` | `write` | Updates the specified Contact Link type. Only fields listed in `update_mask` are applied. Reducing `max_links` below the current number of Linked Contacts of this type returns 409 Conflict. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `contacts.updateNote` | `keap.api.contacts.updateNote` | `write` | Updates a Note for a Contact. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `contacts.upsert` | `keap.api.contacts.upsert` | `destructive` | Creates a new contact or updates a contact as the authenticated user. NB: New Contacts must contain at least one item in `email_addresses` or `phone_numbers` and `country_code` is required if `region` is specified. Existing Contacts are updated with only the values provided in the request. Accepts a `duplicate_option` which performs duplicate checking by one of the following options: `Email`, `EmailAndName`, if a match is found using the option provided, the existing contact will be updated. If an existing contact was not found using the `duplicate_option` provided, a new contact record will be created. You may opt-in or mark a Contact as _Marketable_ by including the following field in the request JSON with an opt-in reason. (This field is also shown in the complete request body sample.) The reason you provide here will help with compliance. Example reasons: "Customer opted-in through webform", "Contact gave explicit permission." ```json "opt_in_reason": "your reason for opt-in" ``` Note that the email address status will only be updated to unconfirmed (marketable) for email addresses that are currently in the following states: Unengaged Marketable Unengaged Non-Marketable Non-Marketable Opt-Out: Manual All other existing statuses e.g. List Unsubscribe, Opt-Out System etc will remain non-marketable and in their existing state. This API only supports a subset of valid timezones. A list of the supported timezones can be found [here](https://developer.infusionsoft.com/faqs/what-timezones-do-contact-calls-accept/). Matches an existing contact by `duplicate_option` (email, or email and name). Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. |
| `dateExpressions.query` | `keap.api.dateExpressions.query` | `read` | Turns a date expression ("next friday", "in 3 days") into dates, in the given time zone. |
| `dealCustomFields.create` | `keap.api.dealCustomFields.create` | `write` | Creates a custom field for deals: its name, label, type, options and validators. |
| `dealCustomFields.delete` | `keap.api.dealCustomFields.delete` | `destructive` | Deletes a custom field for deals. |
| `dealCustomFields.list` | `keap.api.dealCustomFields.list` | `read` | Retrieves a list of custom fields in a tenant. |
| `dealCustomFields.update` | `keap.api.dealCustomFields.update` | `write` | Updates a custom field for deals. |
| `deals.bulkCreate` | `keap.api.deals.bulkCreate` | `write` | Creates multiple deals in bulk. |
| `deals.bulkCreateNotes` | `keap.api.deals.bulkCreateNotes` | `write` | Creates new notes in bulk. |
| `deals.bulkDelete` | `keap.api.deals.bulkDelete` | `destructive` | Deletes a list of deals by their IDs. |
| `deals.count` | `keap.api.deals.count` | `read` | Retrieves the count of deals based on the specified filter criteria. |
| `deals.create` | `keap.api.deals.create` | `write` | Creates a deal in a pipeline stage (`stage_id`) with its name, value, contacts, owners, status and custom fields. |
| `deals.createNote` | `keap.api.deals.createNote` | `write` | Creates a new note for a specific deal. |
| `deals.delete` | `keap.api.deals.delete` | `destructive` | Deletes a deal from its pipeline. |
| `deals.deleteNote` | `keap.api.deals.deleteNote` | `destructive` | Deletes a specific deal note by its ID. |
| `deals.get` | `keap.api.deals.get` | `read` | Fetches a deal: name, value, stage, contacts, owners, status and custom fields. |
| `deals.getNote` | `keap.api.deals.getNote` | `read` | Retrieves a specific deal note by its ID. |
| `deals.list` | `keap.api.deals.list` | `read` | Lists entities based on the provided ListCommand. |
| `deals.listByIds` | `keap.api.deals.listByIds` | `read` | Retrieves a list of deals by their IDs. |
| `deals.listForContact` | `keap.api.deals.listForContact` | `read` | Lists all deals associated with a specific contact. |
| `deals.listNotes` | `keap.api.deals.listNotes` | `read` | Lists all notes associated with a specific deal. |
| `deals.move` | `keap.api.deals.move` | `write` | Moves the specified deal to a specified stage. |
| `deals.moveForContacts` | `keap.api.deals.moveForContacts` | `destructive` | Moves the active deals of specified contacts from one stage to another, in bulk. Moves every active deal of the listed contacts. |
| `deals.update` | `keap.api.deals.update` | `write` | Updates a deal: name, amount, stage, contacts, owners, status, close dates and custom fields (`update_mask` names the fields to change). Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `deals.updateNote` | `keap.api.deals.updateNote` | `write` | Updates a specific deal note by its ID. |
| `deals.validateCustomFields` | `keap.api.deals.validateCustomFields` | `read` | Validates the custom fields in a Deal. |
| `discounts.createCategory` | `keap.api.discounts.createCategory` | `write` | Creates a Category Discount. |
| `discounts.createCategoryCriteria` | `keap.api.discounts.createCategoryCriteria` | `write` | Creates a Category Discount Criteria. |
| `discounts.createFreeTrial` | `keap.api.discounts.createFreeTrial` | `write` | Creates a Subscription Free Trial Discount. |
| `discounts.createFreeTrialCriteria` | `keap.api.discounts.createFreeTrialCriteria` | `write` | Creates a Subscription Free Trial Discount Criteria. |
| `discounts.createOrderTotal` | `keap.api.discounts.createOrderTotal` | `write` | Creates an Order Total Discount. |
| `discounts.createOrderTotalCriteria` | `keap.api.discounts.createOrderTotalCriteria` | `write` | Creates an Order Total Discount Criteria. |
| `discounts.createProduct` | `keap.api.discounts.createProduct` | `write` | Creates a Product Discount. |
| `discounts.createProductCriteria` | `keap.api.discounts.createProductCriteria` | `write` | Creates a Product Discount Criteria. |
| `discounts.createShipping` | `keap.api.discounts.createShipping` | `write` | Creates a Shipping Discount. |
| `discounts.createShippingCriteria` | `keap.api.discounts.createShippingCriteria` | `write` | Creates a Shipping Discount Criteria. |
| `discounts.deleteCategory` | `keap.api.discounts.deleteCategory` | `destructive` | Deletes a specified Category Discount. |
| `discounts.deleteCategoryCriteria` | `keap.api.discounts.deleteCategoryCriteria` | `destructive` | Deletes a specified Category Discount Criteria. |
| `discounts.deleteFreeTrial` | `keap.api.discounts.deleteFreeTrial` | `destructive` | Deletes a specified Subscription Free Trial Discount. |
| `discounts.deleteFreeTrialCriteria` | `keap.api.discounts.deleteFreeTrialCriteria` | `destructive` | Deletes a specified Subscription Free Trial Discount Criteria. |
| `discounts.deleteOrderTotal` | `keap.api.discounts.deleteOrderTotal` | `destructive` | Deletes a specified Order Total Discount. |
| `discounts.deleteOrderTotalCriteria` | `keap.api.discounts.deleteOrderTotalCriteria` | `destructive` | Deletes a specified Order Total Discount Criteria. |
| `discounts.deleteProduct` | `keap.api.discounts.deleteProduct` | `destructive` | Deletes a specified Product Discount. |
| `discounts.deleteProductCriteria` | `keap.api.discounts.deleteProductCriteria` | `destructive` | Deletes a specified Product Discount Criteria. |
| `discounts.deleteShipping` | `keap.api.discounts.deleteShipping` | `destructive` | Deletes a specified Shipping Discount. |
| `discounts.deleteShippingCriteria` | `keap.api.discounts.deleteShippingCriteria` | `destructive` | Deletes a specified Shipping Discount Criteria. |
| `discounts.getCategory` | `keap.api.discounts.getCategory` | `read` | Retrieves a single Category Discount. |
| `discounts.getFreeTrial` | `keap.api.discounts.getFreeTrial` | `read` | Retrieves a Subscription Free Trial Discount. |
| `discounts.getOrderTotal` | `keap.api.discounts.getOrderTotal` | `read` | Retrieves an Order Total Discount. |
| `discounts.getProduct` | `keap.api.discounts.getProduct` | `read` | Retrieves a Product Discount. |
| `discounts.getShipping` | `keap.api.discounts.getShipping` | `read` | Retrieves a Shipping Discount. |
| `discounts.listCategories` | `keap.api.discounts.listCategories` | `read` | Retrieves a list of Category Discounts. |
| `discounts.listFreeTrials` | `keap.api.discounts.listFreeTrials` | `read` | Retrieves a list of Subscription Free Trial Discounts. |
| `discounts.listOrderTotals` | `keap.api.discounts.listOrderTotals` | `read` | Retrieves a list of Order Total Discounts. |
| `discounts.listProducts` | `keap.api.discounts.listProducts` | `read` | Retrieves a list of Product Discounts. |
| `discounts.listShipping` | `keap.api.discounts.listShipping` | `read` | Retrieves a list of Shipping Discounts. |
| `discounts.updateCategory` | `keap.api.discounts.updateCategory` | `write` | Updates a Category Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `discounts.updateFreeTrial` | `keap.api.discounts.updateFreeTrial` | `write` | Updates a Subscription Free Trial Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `discounts.updateOrderTotal` | `keap.api.discounts.updateOrderTotal` | `write` | Updates an Order Total Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `discounts.updateProduct` | `keap.api.discounts.updateProduct` | `write` | Updates a Product Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `discounts.updateShipping` | `keap.api.discounts.updateShipping` | `write` | Updates a Shipping Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `emailAddresses.getStatus` | `keap.api.emailAddresses.getStatus` | `read` | Retrieves the opt-in status for a given Email Address. |
| `emailAddresses.listStatuses` | `keap.api.emailAddresses.listStatuses` | `read` | Retrieve a list of the Status of Email Addresses. |
| `emailAddresses.updateStatus` | `keap.api.emailAddresses.updateStatus` | `destructive` | Updates an Email Address opt-in status You may opt-in or mark an email address as _Marketable_ by including the following field in the request JSON with an opt-in reason. (This field is also shown in the complete request body sample.) The reason you provide here will help with compliance. Example reasons: "Customer opted-in through webform", "Company gave explicit permission." ```json "opt_in_reason": "your reason for opt-in" ``` Note that the email address status will only be updated to `Unconfirmed` (marketable) for email addresses that are currently in the following states: - `Unengaged Marketable` - `Unengaged Non-Marketable` - `Non-Marketable` - `Opt-Out: Manual` All other existing statuses e.g. `List Unsubscribe`, `Opt-Out`, `System` etc will remain non-marketable and in their existing state. Decides whether Keap may send marketing email to the address; record the reason in `opt_in_reason`. |
| `emails.batchCreate` | `keap.api.emails.batchCreate` | `write` | Creates a set of Records of Emails sent to Contacts, maximum 1000 per transaction. It records emails sent outside Keap; nothing is sent. |
| `emails.batchDelete` | `keap.api.emails.batchDelete` | `destructive` | Removes a set of Email Records. Deletes the email records. |
| `emails.create` | `keap.api.emails.create` | `write` | Creates a Record of an Email sent to a Contact. It records an email sent outside Keap; nothing is sent. |
| `emails.delete` | `keap.api.emails.delete` | `destructive` | Deletes a specific Email Record. |
| `emails.get` | `keap.api.emails.get` | `read` | Retrieves a single Email that has been sent. |
| `emails.getTemplate` | `keap.api.emails.getTemplate` | `read` | Retrieve an email template. |
| `emails.list` | `keap.api.emails.list` | `read` | Retrieves a list of emails that have been sent. |
| `emails.listTemplates` | `keap.api.emails.listTemplates` | `read` | Retrieves a paginated list of email templates. |
| `emails.send` | `keap.api.emails.send` | `destructive` | Sends an Email to a list of Contacts. Sends the email to every listed contact. |
| `emails.sendTemplate` | `keap.api.emails.sendTemplate` | `destructive` | Send an email based on a template. Sends the template's email to every listed contact. |
| `files.create` | `keap.api.files.create` | `write` | Uploads a file using multipart/form-data. The `file` part contains the binary file content; `file_name`, `is_public`, `file_association`, and optionally `contact_id` are additional text parts in the same multipart request. Sending these as URL query parameters is not supported. |
| `files.delete` | `keap.api.files.delete` | `destructive` | Deletes a specified file. |
| `files.get` | `keap.api.files.get` | `read` | Fetches a file's details: name, size, type, association and whether it is public. |
| `files.getData` | `keap.api.files.getData` | `read` | Retrieves a file's data. |
| `files.list` | `keap.api.files.list` | `read` | Retrieves a list of files. |
| `files.update` | `keap.api.files.update` | `write` | Updates a file using multipart/form-data. Note that this endpoint uses POST instead of PATCH. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `formFieldTemplates.get` | `keap.api.formFieldTemplates.get` | `read` | Retrieves a form field template by its ID. |
| `formFieldTemplates.list` | `keap.api.formFieldTemplates.list` | `read` | Retrieves a list of form field templates. |
| `forms.create` | `keap.api.forms.create` | `write` | Creates a form (internal, lead, checkout or landing page) with its fields. |
| `forms.delete` | `keap.api.forms.delete` | `destructive` | Deletes a form from the Keap app. |
| `forms.get` | `keap.api.forms.get` | `read` | Retrieves a form by its ID. |
| `forms.getStyle` | `keap.api.forms.getStyle` | `read` | Retrieves the style applied to a form. |
| `forms.list` | `keap.api.forms.list` | `read` | Retrieves a list of forms for the given tenant with optional filtering, sorting, and pagination. |
| `forms.submit` | `keap.api.forms.submit` | `destructive` | Submits a form by creating a new form submission. A submission creates or updates the contact and runs the automations the form starts. |
| `forms.update` | `keap.api.forms.update` | `write` | Updates an existing form by ID. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `forms.updateStyle` | `keap.api.forms.updateStyle` | `write` | Updates a form's style. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `hooks.create` | `keap.api.hooks.create` | `destructive` | To receive hooks, you'll first need to subscribe to events one at a time *and* individually verify each subscription. This operation is used to create hook subscriptions. During this process, Infusionsoft will attempt to verify your subscription. Continue reading to learn how that works. To verify or reactivate a hook subscription, Infusionsoft will make a `POST` request with a temporary secret to the `hookUrl` you provided during creation. The secret is passed as the value of a header named `X-Hook-Secret`. Your response to that `POST` *must* have a status code of `200` and return the same `X-Hook-Secret` header and value pair. Once you've done that, you'll begin receiving hooks. Don't worry if verification fails; you can always request another verification attempt. NB: You will not receive events until the subscription is verified. If the verification process seems confusing, head over to [RESTHooks.org](http://resthooks.org/docs/security/) for more on the concept. Keap checks the URL at once with an `X-Hook-Secret` header the receiver must echo; the plugin adds the tenant's webhook secret to the URL, so Corsair's webhook route answers the check. Sends Keap events to the given URL. |
| `hooks.delete` | `keap.api.hooks.delete` | `destructive` | Stop receiving hooks by deleting an existing hook subscription. |
| `hooks.get` | `keap.api.hooks.get` | `read` | Retrieves an existing hook subscription and its status. If your hook subscription becomes inactive, you may request an activation attempt via Verify a Hook Subscription. |
| `hooks.list` | `keap.api.hooks.list` | `read` | Lists the REST hook subscriptions: event, URL and status (Unverified, Verified or Inactive). |
| `hooks.listEventKeys` | `keap.api.hooks.listEventKeys` | `read` | List the available types of Events that can be listened to. |
| `hooks.update` | `keap.api.hooks.update` | `destructive` | Modify an existing hook subscription using the provided values. Send both fields: the PUT replaces the subscription. Keap checks the new URL the same way as on create. Changes which event goes to which URL. |
| `hooks.verify` | `keap.api.hooks.verify` | `destructive` | This operation is used to verify or reactivate a hook subscription using RESTHooks.org's [Immediate Confirmation](http://resthooks.org/docs/security/) pattern. To verify or reactivate a hook subscription, Infusionsoft will make a `POST` request with a temporary secret to the `hookUrl` you provided during creation. The secret is passed as the value of a header named `X-Hook-Secret`. Your response to that `POST` *must* have a status code of `200` and return the same `X-Hook-Secret` header and value pair. Once you've done that, you'll begin receiving hooks. Don't worry if verification fails; you can always request another verification attempt. NB: You will not receive events until the subscription is verified. If the verification process seems confusing, head over to [RESTHooks.org](http://resthooks.org/docs/security/) for more on the concept. Turns on delivery of Keap events to the subscription's URL. |
| `hooks.verifyDelayed` | `keap.api.hooks.verifyDelayed` | `destructive` | This operation is used to verify or reactivate a hook subscription out-of-band using RESTHooks.org's [Delayed Confirmation](http://resthooks.org/docs/security/) pattern. Use this verification method if you're not able to use the Immediate Confirmation provided through Create a Hook Subscription or Verify a Hook Subscription. This operation allows you to confirm a subscription by manually sending us the `X-Hook-Secret` you received. NB: **The `X-Hook-Secret` _must_ be passed as a _header_.** Don't worry if verification fails; you can always request another verification attempt. NB: You will not receive events until the subscription is verified. If the verification process seems confusing, head over to [RESTHooks.org](http://resthooks.org/docs/security/) for more on the concept. Corsair's webhook route answers Keap's check at once, so this is only for a receiver that could not. Turns on delivery of Keap events to the subscription's URL. |
| `integrations.achieveWordPressOptInGoal` | `keap.api.integrations.achieveWordPressOptInGoal` | `destructive` | Achieves a WordPress Opt-In Option Goal. The contact moves on to the sequences after the opt-in goal, which can send automated emails. |
| `integrations.createWordPressOptIn` | `keap.api.integrations.createWordPressOptIn` | `write` | Adds a value to the list of WordPress Opt-In Options Available. |
| `integrations.deleteWordPressOptIn` | `keap.api.integrations.deleteWordPressOptIn` | `destructive` | Deletes a value from the list of WordPress Opt-In Options Available. |
| `integrations.listWordPressOptIns` | `keap.api.integrations.listWordPressOptIns` | `read` | Retrieves the list of WordPress Opt-In Options available. |
| `leadSourceCategories.create` | `keap.api.leadSourceCategories.create` | `write` | Creates a new Lead Source Category. |
| `leadSourceCategories.delete` | `keap.api.leadSourceCategories.delete` | `destructive` | Deletes the specified Lead Source Category. |
| `leadSourceCategories.get` | `keap.api.leadSourceCategories.get` | `read` | Retrieves a single Lead Source Category for a given ID. |
| `leadSourceCategories.list` | `keap.api.leadSourceCategories.list` | `read` | Retrieves a list of Lead Source Categories. |
| `leadSourceCategories.update` | `keap.api.leadSourceCategories.update` | `write` | Updates a Lead Source Category. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `leadSources.create` | `keap.api.leadSources.create` | `write` | Creates a new Lead Source. |
| `leadSources.createExpense` | `keap.api.leadSources.createExpense` | `write` | Creates a new Lead Source Expense. |
| `leadSources.createRecurringExpense` | `keap.api.leadSources.createRecurringExpense` | `write` | Creates a new Lead Source Recurring Expense. |
| `leadSources.delete` | `keap.api.leadSources.delete` | `destructive` | Deletes a Lead Source by ID. |
| `leadSources.deleteExpense` | `keap.api.leadSources.deleteExpense` | `destructive` | Deletes a lead source expense by ID. |
| `leadSources.deleteRecurringExpense` | `keap.api.leadSources.deleteRecurringExpense` | `destructive` | Deletes a new Lead Source Recurring Expense that belongs to a Lead Source. |
| `leadSources.get` | `keap.api.leadSources.get` | `read` | Retrieves a Lead Source by ID. |
| `leadSources.getExpense` | `keap.api.leadSources.getExpense` | `read` | Retrieves a single Lead Source Expense for a given ID. |
| `leadSources.getRecurringExpense` | `keap.api.leadSources.getRecurringExpense` | `read` | Retrieves a Lead Source Recurring Expense using leadSourceId and leadSourceRecurringExpenseId. |
| `leadSources.list` | `keap.api.leadSources.list` | `read` | Retrieves a list of Lead Sources. |
| `leadSources.listExpenses` | `keap.api.leadSources.listExpenses` | `read` | Retrieves a list of lead source expenses. |
| `leadSources.listExpensesOfRecurringExpense` | `keap.api.leadSources.listExpensesOfRecurringExpense` | `read` | Retrieves a list of expenses incurred from a recurring expense. |
| `leadSources.listRecurringExpenses` | `keap.api.leadSources.listRecurringExpenses` | `read` | Retrieves a list of recurring expenses with lead_source_id and optional 'filter' query param. |
| `leadSources.update` | `keap.api.leadSources.update` | `write` | Updates a Lead Source with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `leadSources.updateExpense` | `keap.api.leadSources.updateExpense` | `write` | Updates a new Lead Source Expense. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `leadSources.updateRecurringExpense` | `keap.api.leadSources.updateRecurringExpense` | `write` | Updates a Lead Source Recurring Expense. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `locales.getCountry` | `keap.api.locales.getCountry` | `read` | Gets a country by its code or name. |
| `locales.getDefaultOptions` | `keap.api.locales.getDefaultOptions` | `read` | List dropdown default options. |
| `locales.getProvince` | `keap.api.locales.getProvince` | `read` | Get a province by its code or name. |
| `locales.listCountries` | `keap.api.locales.listCountries` | `read` | Retrieves a list of countries. |
| `locales.listProvinces` | `keap.api.locales.listProvinces` | `read` | Retrieves a list of provinces for a given country. |
| `merchants.list` | `keap.api.merchants.list` | `read` | Retrieves a list of Merchant accounts. |
| `notes.createCustomField` | `keap.api.notes.createCustomField` | `write` | Creates a custom field of the specified type and options to the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. |
| `notes.createCustomFieldGroup` | `keap.api.notes.createCustomFieldGroup` | `write` | Creates a new custom field group for the Note record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `notes.createCustomFieldTab` | `keap.api.notes.createCustomFieldTab` | `write` | Creates a new custom field tab for the Note record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `notes.deleteCustomField` | `keap.api.notes.deleteCustomField` | `destructive` | Deletes a Custom Field from the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. |
| `notes.deleteCustomFieldGroup` | `keap.api.notes.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `notes.deleteCustomFieldTab` | `keap.api.notes.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `notes.getCustomFieldGroup` | `keap.api.notes.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Note record type. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `notes.getCustomFieldTab` | `keap.api.notes.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Note record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `notes.getModel` | `keap.api.notes.getModel` | `read` | Gets the custom fields for the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. |
| `notes.list` | `keap.api.notes.list` | `read` | Retrieves a list of all notes. |
| `notes.listCustomFieldGroups` | `keap.api.notes.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Note record type. Optionally filter by tab_id to scope to a specific tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `notes.listCustomFieldTabs` | `keap.api.notes.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Note record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `notes.listTemplates` | `keap.api.notes.listTemplates` | `read` | Retrieves a list of Note Templates. |
| `notes.updateCustomField` | `keap.api.notes.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `notes.updateCustomFieldGroup` | `keap.api.notes.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `notes.updateCustomFieldTab` | `keap.api.notes.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `oauth.getUserInfo` | `keap.api.oauth.getUserInfo` | `read` | Retrieves information for the current authenticated end-user, as outlined by the [OpenID Connect specification](http://openid.net/specs/openid-connect-core-1_0.html#UserInfo). |
| `opportunities.create` | `keap.api.opportunities.create` | `write` | Creates a new opportunity as the authenticated user. |
| `opportunities.createCustomField` | `keap.api.opportunities.createCustomField` | `write` | Creates a custom field of the specified type and options to the Opportunity object. |
| `opportunities.createCustomFieldGroup` | `keap.api.opportunities.createCustomFieldGroup` | `write` | Creates a new custom field group for the Opportunity record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. |
| `opportunities.createCustomFieldTab` | `keap.api.opportunities.createCustomFieldTab` | `write` | Creates a new custom field tab for the Opportunity record type. |
| `opportunities.createStage` | `keap.api.opportunities.createStage` | `write` | Creates a new Opportunity Stage. |
| `opportunities.delete` | `keap.api.opportunities.delete` | `destructive` | Deletes the specified Opportunity. |
| `opportunities.deleteCustomField` | `keap.api.opportunities.deleteCustomField` | `destructive` | Deletes a Custom Field from Opportunity. |
| `opportunities.deleteCustomFieldGroup` | `keap.api.opportunities.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. |
| `opportunities.deleteCustomFieldTab` | `keap.api.opportunities.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. |
| `opportunities.deleteStage` | `keap.api.opportunities.deleteStage` | `destructive` | Deletes the specified Opportunity Stage. |
| `opportunities.get` | `keap.api.opportunities.get` | `read` | Retrieves the specified Opportunity. |
| `opportunities.getCustomFieldGroup` | `keap.api.opportunities.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Opportunity record type. |
| `opportunities.getCustomFieldTab` | `keap.api.opportunities.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Opportunity record type. |
| `opportunities.getModel` | `keap.api.opportunities.getModel` | `read` | Get the custom fields for the Opportunity object. |
| `opportunities.getStage` | `keap.api.opportunities.getStage` | `read` | Retrieves the specified Opportunity Stage. |
| `opportunities.getStageMove` | `keap.api.opportunities.getStageMove` | `read` | Retrieves a single historical record of an opportunity being moved from one pipeline stage to another. |
| `opportunities.list` | `keap.api.opportunities.list` | `read` | Retrieves a list of all Opportunities. |
| `opportunities.listCustomFieldGroups` | `keap.api.opportunities.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Opportunity record type. Optionally filter by tab_id to scope to a specific tab. |
| `opportunities.listCustomFieldTabs` | `keap.api.opportunities.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Opportunity record type. |
| `opportunities.listStageMoves` | `keap.api.opportunities.listStageMoves` | `read` | Returns a paginated list of historical stage-move records. |
| `opportunities.listStages` | `keap.api.opportunities.listStages` | `read` | Retrieves a list of Opportunity Stages. |
| `opportunities.update` | `keap.api.opportunities.update` | `write` | Updates specified values of a given opportunity. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `opportunities.updateCustomField` | `keap.api.opportunities.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Opportunity object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `opportunities.updateCustomFieldGroup` | `keap.api.opportunities.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `opportunities.updateCustomFieldTab` | `keap.api.opportunities.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `opportunities.updateStage` | `keap.api.opportunities.updateStage` | `write` | Updates specified values of a given Opportunity Stage. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `orders.applyItemCommission` | `keap.api.orders.applyItemCommission` | `write` | Applies commission to an order item on an existing order. |
| `orders.applyTax` | `keap.api.orders.applyTax` | `write` | Calculate taxes for a single Order for a given order id. |
| `orders.attachFile` | `keap.api.orders.attachFile` | `write` | Attaches an uploaded File to an Order Invoice. |
| `orders.create` | `keap.api.orders.create` | `write` | Creates a one time Order with Order items. |
| `orders.createCustomField` | `keap.api.orders.createCustomField` | `write` | Creates a custom field of the specified type and options to the Order object. |
| `orders.createCustomFieldGroup` | `keap.api.orders.createCustomFieldGroup` | `write` | Creates a new custom field group for the Order record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. |
| `orders.createCustomFieldTab` | `keap.api.orders.createCustomFieldTab` | `write` | Creates a new custom field tab for the Order record type. |
| `orders.createItem` | `keap.api.orders.createItem` | `write` | Creates an order item on an existing order. |
| `orders.createPayment` | `keap.api.orders.createPayment` | `destructive` | Creates a payment record. Alternatively, adds a record of historical or external payment of cash or credit card. With `payment_method_id` it charges that payment method now; otherwise it records a payment made outside Keap. |
| `orders.delete` | `keap.api.orders.delete` | `destructive` | Deletes an Order Note: The Order must not have any transactions recorded to be available for deletion. |
| `orders.deleteCustomField` | `keap.api.orders.deleteCustomField` | `destructive` | Deletes a Custom Field from the Order object. |
| `orders.deleteCustomFieldGroup` | `keap.api.orders.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. |
| `orders.deleteCustomFieldTab` | `keap.api.orders.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. |
| `orders.deleteItem` | `keap.api.orders.deleteItem` | `destructive` | Deletes an order item on an existing order. |
| `orders.detachFile` | `keap.api.orders.detachFile` | `write` | Detaches a File from an Order Invoice. |
| `orders.get` | `keap.api.orders.get` | `read` | Retrieves a single Order for a given order id. |
| `orders.getCustomFieldGroup` | `keap.api.orders.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Order record type. |
| `orders.getCustomFieldTab` | `keap.api.orders.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Order record type. |
| `orders.getItem` | `keap.api.orders.getItem` | `read` | Retrieves a single order item from an existing order. |
| `orders.getModel` | `keap.api.orders.getModel` | `read` | Gets the custom fields for the Order object. |
| `orders.list` | `keap.api.orders.list` | `read` | Retrieves a list of orders. |
| `orders.listCustomFieldGroups` | `keap.api.orders.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Order record type. Optionally filter by tab_id to scope to a specific tab. |
| `orders.listCustomFieldTabs` | `keap.api.orders.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Order record type. |
| `orders.listPayments` | `keap.api.orders.listPayments` | `read` | Retrieves a list of payments made against a given order, including historical or external payments of cash or credit card. |
| `orders.replacePaymentPlan` | `keap.api.orders.replacePaymentPlan` | `destructive` | Replaces the order's payment plan with the given values. Replaces when and how the order's balance is charged. |
| `orders.update` | `keap.api.orders.update` | `write` | Updates an Order. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `orders.updateCustomField` | `keap.api.orders.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Order object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `orders.updateCustomFieldGroup` | `keap.api.orders.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `orders.updateCustomFieldTab` | `keap.api.orders.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `orders.updateItem` | `keap.api.orders.updateItem` | `write` | Updates an Order Item. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `orders.updatePayment` | `keap.api.orders.updatePayment` | `write` | Updates a payment record with external source information and status. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `paymentMethodConfigs.create` | `keap.api.paymentMethodConfigs.create` | `destructive` | Creates configuration details for rendering payment method components. Answers a session key that opens the payment method form for the contact. |
| `paymentMethods.list` | `keap.api.paymentMethods.list` | `read` | Retrieves a list of Payment Methods. |
| `pipelines.bulkUpdateDeals` | `keap.api.pipelines.bulkUpdateDeals` | `destructive` | Updates a pipeline's deals in bulk. Changes the deals in `deal_ids`, or with `exclude_deal_ids_specified` every deal of the pipeline the filters match except those ids; an empty selection is refused before anything is sent. |
| `pipelines.countDeals` | `keap.api.pipelines.countDeals` | `read` | Retrieves the count of deals for a specific pipeline. |
| `pipelines.create` | `keap.api.pipelines.create` | `write` | Creates a deal pipeline with its stages. |
| `pipelines.delete` | `keap.api.pipelines.delete` | `destructive` | Deletes a deal pipeline; `new_stage_id` names the stage its deals move to. |
| `pipelines.get` | `keap.api.pipelines.get` | `read` | Fetches a deal pipeline and its stages. |
| `pipelines.getDisplayForm` | `keap.api.pipelines.getDisplayForm` | `read` | Retrieves a specific display form by a pipeline ID. |
| `pipelines.getOutcomeLabels` | `keap.api.pipelines.getOutcomeLabels` | `read` | Gets the outcome labels for a pipeline. |
| `pipelines.list` | `keap.api.pipelines.list` | `read` | Lists entities based on the provided ListCommand. |
| `pipelines.listDeals` | `keap.api.pipelines.listDeals` | `read` | Retrieves the list of deals for a specific pipeline. |
| `pipelines.listStages` | `keap.api.pipelines.listStages` | `read` | Retrieves a list of stages for a specific pipeline. |
| `pipelines.listSummaries` | `keap.api.pipelines.listSummaries` | `read` | Retrieves a list of pipeline summaries. |
| `pipelines.setOutcomeLabels` | `keap.api.pipelines.setOutcomeLabels` | `write` | Sets the outcome labels for a pipeline. |
| `pipelines.update` | `keap.api.pipelines.update` | `write` | Renames a deal pipeline. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `pipelines.updateDisplayForm` | `keap.api.pipelines.updateDisplayForm` | `write` | Updates a display form. |
| `pipelineStages.countDeals` | `keap.api.pipelineStages.countDeals` | `read` | Counts the number of deals in a specific stage. |
| `pipelineStages.create` | `keap.api.pipelineStages.create` | `write` | Creates a stage in a deal pipeline. |
| `pipelineStages.delete` | `keap.api.pipelineStages.delete` | `destructive` | Deletes a stage by its identifier for a given tenant. |
| `pipelineStages.get` | `keap.api.pipelineStages.get` | `read` | Fetches a stage of a deal pipeline. |
| `pipelineStages.list` | `keap.api.pipelineStages.list` | `read` | Lists entities based on the provided ListCommand. |
| `pipelineStages.listDeals` | `keap.api.pipelineStages.listDeals` | `read` | Retrieves a list of deals for a specific stage. |
| `pipelineStages.update` | `keap.api.pipelineStages.update` | `write` | Renames a pipeline stage or moves it between two other stages. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `productCategories.assignProducts` | `keap.api.productCategories.assignProducts` | `destructive` | Updates the list of products assigned to a Product Category. **Note:** The full list of product IDs that should remain assigned must be provided; any IDs omitted are removed automatically. Products left out of `product_ids` are taken off the category. |
| `productCategories.create` | `keap.api.productCategories.create` | `write` | Creates a new Product Category. |
| `productCategories.createImage` | `keap.api.productCategories.createImage` | `write` | Creates the product category image file and uploads it to the specified product category. |
| `productCategories.delete` | `keap.api.productCategories.delete` | `destructive` | Deletes the specified Product Category, its sub-categories, and removes products from it. |
| `productCategories.deleteImage` | `keap.api.productCategories.deleteImage` | `destructive` | Deletes the image from the specified product category. |
| `productCategories.get` | `keap.api.productCategories.get` | `read` | Gets a single Product Category. |
| `productCategories.list` | `keap.api.productCategories.list` | `read` | Retrieves a list of Product Categories. |
| `productCategories.listAssignedProducts` | `keap.api.productCategories.listAssignedProducts` | `read` | Retrieves a list of Products assigned to Product Categories. |
| `productCategories.update` | `keap.api.productCategories.update` | `write` | Updates a single Product Category. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `productInterestBundles.create` | `keap.api.productInterestBundles.create` | `write` | Creates a new Product Interest Bundle. |
| `productInterestBundles.createInterest` | `keap.api.productInterestBundles.createInterest` | `write` | Creates a new Product Interest in an existing Bundle. |
| `productInterestBundles.delete` | `keap.api.productInterestBundles.delete` | `destructive` | Deletes an existing Product Interest Bundle. |
| `productInterestBundles.deleteInterest` | `keap.api.productInterestBundles.deleteInterest` | `destructive` | Deletes an existing Product Interest from an existing Bundle. |
| `productInterestBundles.get` | `keap.api.productInterestBundles.get` | `read` | Gets a single Product Interest Bundle. |
| `productInterestBundles.list` | `keap.api.productInterestBundles.list` | `read` | Retrieves a list of Product Interest Bundles. |
| `productInterestBundles.update` | `keap.api.productInterestBundles.update` | `write` | Updates an existing Product Interest Bundle. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `productInterestBundles.updateInterest` | `keap.api.productInterestBundles.updateInterest` | `write` | Updates an existing Product Interest in an existing Bundle. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `products.adjustInventory` | `keap.api.products.adjustInventory` | `write` | Increase or decrease the quantity of the Product. |
| `products.create` | `keap.api.products.create` | `write` | Creates a new product. |
| `products.createImage` | `keap.api.products.createImage` | `write` | Creates the Product Image file and uploads it to the specified Product. With `legacy: true` the upload replaces the legacy cart image the product already has. |
| `products.createOption` | `keap.api.products.createOption` | `write` | Creates a new product option. |
| `products.createOptionListItem` | `keap.api.products.createOptionListItem` | `write` | Adds product option values to a product option of type LIST. |
| `products.createSubscriptionPlan` | `keap.api.products.createSubscriptionPlan` | `write` | Creates a Subscription Plan. |
| `products.delete` | `keap.api.products.delete` | `destructive` | Deletes a single product. |
| `products.deleteImage` | `keap.api.products.deleteImage` | `destructive` | Deletes the Product Image from the specified Product. |
| `products.deleteOption` | `keap.api.products.deleteOption` | `destructive` | Deletes a single product option. |
| `products.deleteOptionListItem` | `keap.api.products.deleteOptionListItem` | `destructive` | Deletes a single option value in a Product Option of type LIST. |
| `products.deleteSubscriptionPlan` | `keap.api.products.deleteSubscriptionPlan` | `destructive` | Deletes a Subscription Plan. |
| `products.get` | `keap.api.products.get` | `read` | Gets a single Product. |
| `products.getLegacyImageData` | `keap.api.products.getLegacyImageData` | `read` | Retrieves the product's legacy image. |
| `products.getOption` | `keap.api.products.getOption` | `read` | Retrieves a Product Option. |
| `products.getSubscriptionPlan` | `keap.api.products.getSubscriptionPlan` | `read` | Retrieves a Subscription Plan. |
| `products.list` | `keap.api.products.list` | `read` | Retrieves a list of Products. |
| `products.listOptions` | `keap.api.products.listOptions` | `read` | Retrieves all options of a Product. |
| `products.listSubscriptionPlans` | `keap.api.products.listSubscriptionPlans` | `read` | Retrieves a list of Subscription Plans. |
| `products.update` | `keap.api.products.update` | `write` | Updates a product. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `products.updateOption` | `keap.api.products.updateOption` | `write` | Updates a product option. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `products.updateOptionListItem` | `keap.api.products.updateOptionListItem` | `write` | Updates a single product option value. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `products.updateSubscriptionPlan` | `keap.api.products.updateSubscriptionPlan` | `write` | Updates a Subscription Plan. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `referrals.create` | `keap.api.referrals.create` | `write` | Creates a new referral partner referral on the provided contact. |
| `referrals.list` | `keap.api.referrals.list` | `read` | Retrieves a list of all referrals with optional filtering and sorting. |
| `reports.get` | `keap.api.reports.get` | `read` | Retrieves information about a Report as defined in the application (identified as Saved Search) Keap marks this route deprecated. |
| `reports.getModel` | `keap.api.reports.getModel` | `read` | Retrieves the list of fields available for a Report (Saved Search). The returned field `name` values can be used in the `fields` parameter when running the report. |
| `reports.list` | `keap.api.reports.list` | `read` | Retrieves a list of Reports as defined in the application (identified as Saved Search) Keap marks this route deprecated. |
| `reports.run` | `keap.api.reports.run` | `read` | Runs a report as defined in the application (identified as Saved Search) Keap marks this route deprecated. |
| `sales.listPayments` | `keap.api.sales.listPayments` | `read` | Retrieves a list of payments. |
| `sales.listTransactions` | `keap.api.sales.listTransactions` | `read` | Retrieves a list of sales transactions. |
| `sales.setDefaultMerchant` | `keap.api.sales.setDefaultMerchant` | `destructive` | Sets the specified Merchant Account as the default Merchant Account. Sets which merchant account takes the app's card payments. |
| `settings.getApplicationConfiguration` | `keap.api.settings.getApplicationConfiguration` | `read` | Get configuration values for the application instance. |
| `settings.getContactOptionTypes` | `keap.api.settings.getContactOptionTypes` | `read` | Gets a list of Contact Option types. |
| `settings.isApplicationEnabled` | `keap.api.settings.isApplicationEnabled` | `read` | Check if the application is enabled or not. |
| `shipping.listMethods` | `keap.api.shipping.listMethods` | `read` | Retrieves a list of Shipping methods. |
| `subscriptions.cancel` | `keap.api.subscriptions.cancel` | `destructive` | Cancels the specified subscription. Stops the subscription's billing. |
| `subscriptions.create` | `keap.api.subscriptions.create` | `destructive` | Creates a subscription with the specified product and product subscription id. Bills the contact for the plan on its schedule, charging the payment method when `auto_charge` is on. |
| `subscriptions.createCustomField` | `keap.api.subscriptions.createCustomField` | `write` | Creates a custom field of the specified type and options to the Subscription object. |
| `subscriptions.createCustomFieldGroup` | `keap.api.subscriptions.createCustomFieldGroup` | `write` | Creates a new custom field group for the Subscription record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. |
| `subscriptions.createCustomFieldTab` | `keap.api.subscriptions.createCustomFieldTab` | `write` | Creates a new custom field tab for the Subscription record type. |
| `subscriptions.deleteCustomField` | `keap.api.subscriptions.deleteCustomField` | `destructive` | Deletes a custom field from the Subscription object. |
| `subscriptions.deleteCustomFieldGroup` | `keap.api.subscriptions.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. |
| `subscriptions.deleteCustomFieldTab` | `keap.api.subscriptions.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. |
| `subscriptions.get` | `keap.api.subscriptions.get` | `read` | Retrieves a single subscription. |
| `subscriptions.getCustomFieldGroup` | `keap.api.subscriptions.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Subscription record type. |
| `subscriptions.getCustomFieldTab` | `keap.api.subscriptions.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Subscription record type. |
| `subscriptions.getModel` | `keap.api.subscriptions.getModel` | `read` | Get the custom fields for the Subscription object. |
| `subscriptions.invoice` | `keap.api.subscriptions.invoice` | `destructive` | Generates invoices from all cycles of a subscription that are due. Returns the most recently billed invoice. Bills every cycle of the subscription that is due. |
| `subscriptions.list` | `keap.api.subscriptions.list` | `read` | Retrieves a list of subscriptions using the specified search criteria. |
| `subscriptions.listCustomFieldGroups` | `keap.api.subscriptions.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Subscription record type. Optionally filter by tab_id to scope to a specific tab. |
| `subscriptions.listCustomFieldTabs` | `keap.api.subscriptions.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Subscription record type. |
| `subscriptions.update` | `keap.api.subscriptions.update` | `write` | Updates a Subscription. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `subscriptions.updateCustomField` | `keap.api.subscriptions.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Subscription object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `subscriptions.updateCustomFieldGroup` | `keap.api.subscriptions.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `subscriptions.updateCustomFieldTab` | `keap.api.subscriptions.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `tags.applyToContacts` | `keap.api.tags.applyToContacts` | `destructive` | Applies a Tag to a list of Contacts. A tag can start automations and campaign goals for each contact, which can send automated emails. |
| `tags.countContacts` | `keap.api.tags.countContacts` | `read` | Returns the total number of contacts associated with the given tag. |
| `tags.create` | `keap.api.tags.create` | `write` | Creates a tag with a name, description and category. |
| `tags.createCategory` | `keap.api.tags.createCategory` | `write` | Creates a new Tag Category. |
| `tags.delete` | `keap.api.tags.delete` | `destructive` | Deletes a tag and takes it off every contact that has it. |
| `tags.deleteCategory` | `keap.api.tags.deleteCategory` | `destructive` | Deletes the specified Tag Category. |
| `tags.get` | `keap.api.tags.get` | `read` | Retrieves information about the specified Tag. |
| `tags.getCategory` | `keap.api.tags.getCategory` | `read` | Returns information about the specified Tag Category. |
| `tags.list` | `keap.api.tags.list` | `read` | Retrieves a list of Tags defined in the application To search for `null` or empty fields use `filter==NONE`. |
| `tags.listCategories` | `keap.api.tags.listCategories` | `read` | Retrieves a list of defined Tag Categories To search for `null` or empty fields use `filter==NONE`. |
| `tags.listCompanies` | `keap.api.tags.listCompanies` | `read` | Retrieves a list of Companies that have the given Tag applied. To search for `null` or empty fields use `filter==NONE`. |
| `tags.listContactAssociations` | `keap.api.tags.listContactAssociations` | `read` | Bulk-retrieves tag-contact associations across multiple tags in a single request. Use the `-` wildcard in place of a single tag id and pass the tag IDs in the `filter`. Returns lightweight association tuples (`contact_id`, `tag_id`, `applied_at`) — not full contact or tag entities. Results are cursor-paginated via `page_token`. **Filters** (`filter=key==value`, semicolon-separated; `tag_ids` is required): - `tag_ids` — **required**; comma-separated tag IDs, max 100 (e.g. `tag_ids==101,102,103`) - `since_applied_time` — optional; ISO-8601 datetime; associations applied at/after this time - `until_applied_time` — optional; ISO-8601 datetime; associations applied at/before this time Results are scoped to the contacts the caller is permitted to see. Example: `GET /rest/v2/tags/-/contacts?filter=tag_ids==101,102;since_applied_time==2024-06-01T00:00:00Z`. |
| `tags.listContacts` | `keap.api.tags.listContacts` | `read` | Retrieves a list of Contacts with the specified Tag To search for `null` or empty fields use `filter==NONE`. |
| `tags.removeFromContacts` | `keap.api.tags.removeFromContacts` | `write` | Removes a Tag from a list of Contacts. |
| `tags.update` | `keap.api.tags.update` | `write` | Updates a Tag with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `tags.updateCategory` | `keap.api.tags.updateCategory` | `write` | Updates a Tag Category with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `taskAppointments.list` | `keap.api.taskAppointments.list` | `read` | Retrieves a paginated list of Task Appointments. |
| `tasks.create` | `keap.api.tasks.create` | `write` | Creates a new task as the authenticated user. |
| `tasks.createCustomField` | `keap.api.tasks.createCustomField` | `write` | Creates a custom field of the specified type and options to the Task object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. |
| `tasks.createCustomFieldGroup` | `keap.api.tasks.createCustomFieldGroup` | `write` | Creates a new custom field group for the Task record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `tasks.createCustomFieldTab` | `keap.api.tasks.createCustomFieldTab` | `write` | Creates a new custom field tab for the Task record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `tasks.delete` | `keap.api.tasks.delete` | `destructive` | Deletes a single task. |
| `tasks.deleteCustomField` | `keap.api.tasks.deleteCustomField` | `destructive` | Deletes a Custom Field from the Task object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. |
| `tasks.deleteCustomFieldGroup` | `keap.api.tasks.deleteCustomFieldGroup` | `destructive` | Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `tasks.deleteCustomFieldTab` | `keap.api.tasks.deleteCustomFieldTab` | `destructive` | Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `tasks.get` | `keap.api.tasks.get` | `read` | Retrieves a single task. |
| `tasks.getCustomFieldGroup` | `keap.api.tasks.getCustomFieldGroup` | `read` | Retrieves a single custom field group by id for the Task record type. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `tasks.getCustomFieldTab` | `keap.api.tasks.getCustomFieldTab` | `read` | Retrieves a single custom field tab by id for the Task record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `tasks.getModel` | `keap.api.tasks.getModel` | `read` | Get the custom fields for the Task object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. |
| `tasks.list` | `keap.api.tasks.list` | `read` | Retrieves a list of tasks based on the provided filter. Tasks which are not assigned to a User may be queried with user_id==UNASSIGNED. |
| `tasks.listCustomFieldGroups` | `keap.api.tasks.listCustomFieldGroups` | `read` | Retrieves a list of custom field groups for the Task record type. Optionally filter by tab_id to scope to a specific tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. |
| `tasks.listCustomFieldTabs` | `keap.api.tasks.listCustomFieldTabs` | `read` | Retrieves a list of custom field tabs for the Task record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. |
| `tasks.update` | `keap.api.tasks.update` | `write` | Updates a task with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `tasks.updateCustomField` | `keap.api.tasks.updateCustomField` | `write` | Updates a custom field of the specified type and options to the Task object. Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `tasks.updateCustomFieldGroup` | `keap.api.tasks.updateCustomFieldGroup` | `write` | Updates an existing custom field group. Only fields listed in `update_mask` are applied. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `tasks.updateCustomFieldTab` | `keap.api.tasks.updateCustomFieldTab` | `write` | Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). |
| `userGroups.get` | `keap.api.userGroups.get` | `read` | Retrieves a single user group by its ID. |
| `userGroups.list` | `keap.api.userGroups.list` | `read` | Retrieves a list of all user groups in the application. |
| `users.create` | `keap.api.users.create` | `destructive` | Creates a new user record. NB: Users will be invited to the application and remain in the "Invited" status until the user accepts the invite. "Inactive" users will not take up a user license. Invites the person to sign in to the Keap app; the invite email goes out at once. |
| `users.get` | `keap.api.users.get` | `read` | Retrieves a specific User. |
| `users.getSignature` | `keap.api.users.getSignature` | `read` | Retrieves a HTML snippet that contains the user's email signature. |
| `users.list` | `keap.api.users.list` | `read` | Retrieves a list of users. |
| `users.update` | `keap.api.users.update` | `destructive` | Updates information on a specific User. The job title is the `title` field, and `job_title` in `update_mask`. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Changes a user's name, email, address and phone details. |
| `webforms.getHtml` | `keap.api.webforms.getHtml` | `read` | Fetches a web form's HTML. |
| `webforms.list` | `keap.api.webforms.list` | `read` | Retrieves a list of webforms. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 47 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/keap

## License

Apache-2.0
