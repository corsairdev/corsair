# @corsair-dev/sellsy

Manage Sellsy CRM contacts, companies, opportunities, tasks, invoices, and sales documents.

## Install

```bash
pnpm add @corsair-dev/sellsy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountingCodes.create` | `sellsy.api.accountingCodes.create` | `write` | Create an accounting code in the connected Sellsy account. |
| `accountingCodes.delete` | `sellsy.api.accountingCodes.delete` | `destructive` | Delete an accounting code in the connected Sellsy account. |
| `accountingCodes.list` | `sellsy.api.accountingCodes.list` | `read` | Get list of accounting codes. |
| `accountingCodes.searchAccountingCodes` | `sellsy.api.accountingCodes.searchAccountingCodes` | `read` | Search in list of accouting codes. |
| `accountingJournal.create` | `sellsy.api.accountingJournal.create` | `read` | Search in list of accounting journal. |
| `accountingJournal.exportAccountingJournal` | `sellsy.api.accountingJournal.exportAccountingJournal` | `destructive` | Export list of accounting journal. |
| `accountingJournal.get` | `sellsy.api.accountingJournal.get` | `read` | Get list of accounting journal. |
| `accountingJournal.list` | `sellsy.api.accountingJournal.list` | `read` | Get meta informations for accounting journal in the connected Sellsy account. |
| `accounts.activateConformities` | `sellsy.api.accounts.activateConformities` | `destructive` | Definitively activate invoice conformity. |
| `accounts.getConformities` | `sellsy.api.accounts.getConformities` | `read` | Get invoicing conformity state. |
| `accounts.getDocuments` | `sellsy.api.accounts.getDocuments` | `read` | Get your invoices and credit notes in the connected Sellsy account. |
| `activities.create` | `sellsy.api.activities.create` | `read` | Search in activity in the connected Sellsy account. |
| `activities.exportCrm` | `sellsy.api.activities.exportCrm` | `destructive` | Export the CRM activity in the connected Sellsy account. |
| `activities.getCrm` | `sellsy.api.activities.getCrm` | `read` | Get the CRM activity in the connected Sellsy account. |
| `activities.metaCrmMetas` | `sellsy.api.activities.metaCrmMetas` | `read` | Get metadata, ie everything you need to build the form (filter labels, static values aso..). |
| `activities.searchCrm` | `sellsy.api.activities.searchCrm` | `read` | Search in CRM activity in the connected Sellsy account. |
| `addresses.list` | `sellsy.api.addresses.list` | `read` | List account addresses in the connected Sellsy account. |
| `ai.extractExtraction` | `sellsy.api.ai.extractExtraction` | `destructive` | Send a free text to Sellsy AI, which extracts structured data according to the requested type. |
| `assignedStaffLabels.list` | `sellsy.api.assignedStaffLabels.list` | `read` | List all assigned staff labels. |
| `calendarEvents.create` | `sellsy.api.calendarEvents.create` | `write` | Create a calendar event in the connected Sellsy account. |
| `calendarEvents.delete` | `sellsy.api.calendarEvents.delete` | `destructive` | Delete calendar event in the connected Sellsy account. |
| `calendarEvents.get` | `sellsy.api.calendarEvents.get` | `read` | Get calendar event in the connected Sellsy account. |
| `calendarEvents.getLabels` | `sellsy.api.calendarEvents.getLabels` | `read` | Get all calendar events labels available. |
| `calendarEvents.list` | `sellsy.api.calendarEvents.list` | `read` | Get a list of calendar event. With an Outlook synchronized calendar, only the events of the authenticated staff are returned, and the same event appears once per synchronized calendar. |
| `calendarEvents.searchCalendarEvents` | `sellsy.api.calendarEvents.searchCalendarEvents` | `read` | Search calendar events. With an Outlook synchronized calendar, only the events of the authenticated staff are returned, and the same event appears once per synchronized calendar. |
| `calendarEvents.update` | `sellsy.api.calendarEvents.update` | `write` | Update calendar event in the connected Sellsy account. |
| `calendars.list` | `sellsy.api.calendars.list` | `read` | Returns the list of calendars available on the authenticated user's synced provider (Google or Outlook). Returns an empty list when the user is on the native Sellsy agenda. |
| `checkLabels.list` | `sellsy.api.checkLabels.list` | `read` | List check labels in the connected Sellsy account. |
| `comments.create` | `sellsy.api.comments.create` | `write` | Create a comment in the connected Sellsy account. |
| `comments.delete` | `sellsy.api.comments.delete` | `destructive` | Delete a comment in the connected Sellsy account. |
| `comments.get` | `sellsy.api.comments.get` | `read` | Get comment details in the connected Sellsy account. |
| `comments.list` | `sellsy.api.comments.list` | `read` | Comments List in the connected Sellsy account. |
| `comments.searchComments` | `sellsy.api.comments.searchComments` | `read` | Search through comments. |
| `comments.update` | `sellsy.api.comments.update` | `write` | Update a comment in the connected Sellsy account. |
| `companies.convert` | `sellsy.api.companies.convert` | `destructive` | Convert prospect company to client company in the connected Sellsy account. |
| `companies.create` | `sellsy.api.companies.create` | `write` | Create a company Automatic enrichment from the SIRET When legal_france.siret matches a French establishment, the company is enriched with its public data (name, SIREN, VAT, APE/NAF code...). Only empty fields are filled in, the values you send are never overwritten. Enrichment is asynchronous: fetch the company afterwards to get the enriched values. See GET /companies/{id}/synchronization/fields to know which fields are synchronized. |
| `companies.createAddresses` | `sellsy.api.companies.createAddresses` | `write` | Create a company address in the connected Sellsy account. |
| `companies.createPayments` | `sellsy.api.companies.createPayments` | `destructive` | Record a payment on a company This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `companies.delete` | `sellsy.api.companies.delete` | `destructive` | Delete company in the connected Sellsy account. |
| `companies.deleteAddresses` | `sellsy.api.companies.deleteAddresses` | `destructive` | Delete a company address in the connected Sellsy account. |
| `companies.exportCompanies` | `sellsy.api.companies.exportCompanies` | `destructive` | Export companies in the connected Sellsy account. |
| `companies.get` | `sellsy.api.companies.get` | `read` | Fetch company informations. |
| `companies.getAddresses` | `sellsy.api.companies.getAddresses` | `read` | Get company addresses in the connected Sellsy account. |
| `companies.getCompanyAddress` | `sellsy.api.companies.getCompanyAddress` | `read` | Get a company address in the connected Sellsy account. |
| `companies.getContacts` | `sellsy.api.companies.getContacts` | `read` | Get a company contacts in the connected Sellsy account. |
| `companies.getCustomFields` | `sellsy.api.companies.getCustomFields` | `read` | Get list of custom fields for a company. |
| `companies.getFavouriteFilters` | `sellsy.api.companies.getFavouriteFilters` | `read` | List favourite filters for faster access to specific companies > Favourite filters can be applied directly to company search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `companies.getFiles` | `sellsy.api.companies.getFiles` | `read` | List directories and files attached to a company This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `companies.getSmartTags` | `sellsy.api.companies.getSmartTags` | `read` | Get list of smart tags for a company. |
| `companies.linkContacts` | `sellsy.api.companies.linkContacts` | `write` | Link a contact at one company in the connected Sellsy account. |
| `companies.linkSmartTags` | `sellsy.api.companies.linkSmartTags` | `write` | Link a list of smart tag to a company. |
| `companies.list` | `sellsy.api.companies.list` | `read` | Get a list of companies. |
| `companies.searchCompanies` | `sellsy.api.companies.searchCompanies` | `read` | Search companies in the connected Sellsy account. |
| `companies.setSharing` | `sellsy.api.companies.setSharing` | `destructive` | Update company sharing in the connected Sellsy account. |
| `companies.unlinkContacts` | `sellsy.api.companies.unlinkContacts` | `destructive` | Unlink a contact of company in the connected Sellsy account. |
| `companies.update` | `sellsy.api.companies.update` | `write` | Update Company informations Automatic enrichment from the SIRET When legal_france.siret is set or changed and matches a French establishment, the company is enriched with its public data. Only empty fields are filled in, existing values are never overwritten. A field with the same value as the establishment becomes synchronized, a field with a different value becomes not synchronized. On a SIRET change, this is computed again against the new establishment, including previously synchronized fields. Enrichment is asynchronous: fetch the company afterwards to get the enriched values. See GET /companies/{id}/synchronization/fields to know which fields are synchronized. |
| `companies.updateAddresses` | `sellsy.api.companies.updateAddresses` | `write` | Update a company address in the connected Sellsy account. |
| `companies.updateContacts` | `sellsy.api.companies.updateContacts` | `write` | Update a contact of company link in the connected Sellsy account. |
| `companies.updateCustomFields` | `sellsy.api.companies.updateCustomFields` | `write` | Update list of custom fields for a company. |
| `contacts.create` | `sellsy.api.contacts.create` | `write` | Create a contact in the connected Sellsy account. |
| `contacts.createAddresses` | `sellsy.api.contacts.createAddresses` | `write` | Create a contact address in the connected Sellsy account. |
| `contacts.delete` | `sellsy.api.contacts.delete` | `destructive` | Delete contact in the connected Sellsy account. |
| `contacts.deleteAddresses` | `sellsy.api.contacts.deleteAddresses` | `destructive` | Delete a contact address in the connected Sellsy account. |
| `contacts.exportContacts` | `sellsy.api.contacts.exportContacts` | `destructive` | Export contacts in the connected Sellsy account. |
| `contacts.get` | `sellsy.api.contacts.get` | `read` | Fetch contact informations. |
| `contacts.getAddresses` | `sellsy.api.contacts.getAddresses` | `read` | Get contact addresses in the connected Sellsy account. |
| `contacts.getCompanies` | `sellsy.api.contacts.getCompanies` | `read` | Get the companies of a contact. |
| `contacts.getContactAddress` | `sellsy.api.contacts.getContactAddress` | `read` | Get a contact address in the connected Sellsy account. |
| `contacts.getCustomFields` | `sellsy.api.contacts.getCustomFields` | `read` | Get list of custom fields for a contact. |
| `contacts.getFavouriteFilters` | `sellsy.api.contacts.getFavouriteFilters` | `read` | List favourite filters for faster access to specific contacts > Favourite filters can be applied directly to contact search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `contacts.getFiles` | `sellsy.api.contacts.getFiles` | `read` | List directories and files attached to a contact This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `contacts.getSmartTags` | `sellsy.api.contacts.getSmartTags` | `read` | Get list of smart tags for a contact. |
| `contacts.linkSmartTags` | `sellsy.api.contacts.linkSmartTags` | `write` | Link a list of smart tag to a contact. |
| `contacts.list` | `sellsy.api.contacts.list` | `read` | Contacts List in the connected Sellsy account. |
| `contacts.searchContacts` | `sellsy.api.contacts.searchContacts` | `read` | Search contacts in the connected Sellsy account. |
| `contacts.setSharing` | `sellsy.api.contacts.setSharing` | `destructive` | Update contact sharing in the connected Sellsy account. |
| `contacts.update` | `sellsy.api.contacts.update` | `write` | Update contact informations. |
| `contacts.updateAddresses` | `sellsy.api.contacts.updateAddresses` | `write` | Update a contact address in the connected Sellsy account. |
| `contacts.updateCustomFields` | `sellsy.api.contacts.updateCustomFields` | `write` | Update list of custom fields for a contact. |
| `countries.list` | `sellsy.api.countries.list` | `read` | Get a list of countries. |
| `creditNotes.compute` | `sellsy.api.creditNotes.compute` | `read` | Compute a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.create` | `sellsy.api.creditNotes.create` | `destructive` | Create a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon. |
| `creditNotes.get` | `sellsy.api.creditNotes.get` | `read` | Get a credit note by ID This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.getCustomFields` | `sellsy.api.creditNotes.getCustomFields` | `read` | Get list of custom fields for a credit note. |
| `creditNotes.getFavouriteFilters` | `sellsy.api.creditNotes.getFavouriteFilters` | `read` | List favourite filters for faster access to specific credit-notes > Favourite filters can be applied directly to credit-note search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.getFiles` | `sellsy.api.creditNotes.getFiles` | `read` | List directories and files attached to an credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.getInvoices` | `sellsy.api.creditNotes.getInvoices` | `read` | Get list of invoices linked to a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.getPayments` | `sellsy.api.creditNotes.getPayments` | `read` | Get list of payments for an credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.getSmartTags` | `sellsy.api.creditNotes.getSmartTags` | `read` | Get list of smart-tags for a credit note. |
| `creditNotes.linkDiscountInclTaxes` | `sellsy.api.creditNotes.linkDiscountInclTaxes` | `destructive` | Link a discount including taxes to a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.linkInvoices` | `sellsy.api.creditNotes.linkInvoices` | `destructive` | Link an invoice to a credit note for a specific amount. Returns `403` when the credit note has been refused by the e-invoicing platform (lifecycle status `210`, `213` or `501`); unlinking remains possible. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.linkPayments` | `sellsy.api.creditNotes.linkPayments` | `destructive` | Link a payment to a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.linkSmartTags` | `sellsy.api.creditNotes.linkSmartTags` | `destructive` | Link a list of smart-tags to a credit note. |
| `creditNotes.list` | `sellsy.api.creditNotes.list` | `read` | Get a list of credit notes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.searchCreditNotes` | `sellsy.api.creditNotes.searchCreditNotes` | `read` | Search credit notes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.setSharing` | `sellsy.api.creditNotes.setSharing` | `destructive` | Update credit note sharing in the connected Sellsy account. |
| `creditNotes.unlinkDiscountInclTaxes` | `sellsy.api.creditNotes.unlinkDiscountInclTaxes` | `destructive` | Unlink a discount including taxes from a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.unlinkInvoices` | `sellsy.api.creditNotes.unlinkInvoices` | `destructive` | Unlink an invoice from a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.unlinkPayments` | `sellsy.api.creditNotes.unlinkPayments` | `destructive` | Unlink a payment from a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `creditNotes.update` | `sellsy.api.creditNotes.update` | `destructive` | Update a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon. |
| `creditNotes.updateCustomFields` | `sellsy.api.creditNotes.updateCustomFields` | `destructive` | Update list of custom fields for a credit note. |
| `creditNotes.validate` | `sellsy.api.creditNotes.validate` | `destructive` | Validate a credit note in status draft. Update the status to due. You could provide a date if you want to change the credit note date. Credit note can not be updated after validation. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `currencies.list` | `sellsy.api.currencies.list` | `read` | Get all currencies of the corp. |
| `customActivities.create` | `sellsy.api.customActivities.create` | `write` | Create a custom activity. |
| `customActivities.delete` | `sellsy.api.customActivities.delete` | `destructive` | Delete a custom activity. |
| `customActivities.get` | `sellsy.api.customActivities.get` | `read` | Fetch custom activity informations. |
| `customActivities.list` | `sellsy.api.customActivities.list` | `read` | Get a list of custom activities. |
| `customActivities.search` | `sellsy.api.customActivities.search` | `write` | Search Custom Activities in the connected Sellsy account. |
| `customActivities.update` | `sellsy.api.customActivities.update` | `write` | Update Custom Activity in the connected Sellsy account. |
| `customActivityTypes.create` | `sellsy.api.customActivityTypes.create` | `write` | Create a custom activity type. |
| `customActivityTypes.get` | `sellsy.api.customActivityTypes.get` | `read` | Get a custom activity type. |
| `customActivityTypes.list` | `sellsy.api.customActivityTypes.list` | `read` | Get a list of custom actvity types. |
| `customActivityTypes.update` | `sellsy.api.customActivityTypes.update` | `write` | Update a custom activity type. |
| `customFields.create` | `sellsy.api.customFields.create` | `read` | Custom Fields Search in the connected Sellsy account. |
| `customFields.get` | `sellsy.api.customFields.get` | `read` | Fetch a custom field informations. |
| `customFields.list` | `sellsy.api.customFields.list` | `read` | Get a list of custom fields. |
| `deliveries.create` | `sellsy.api.deliveries.create` | `read` | Search deliveries This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `deliveries.get` | `sellsy.api.deliveries.get` | `read` | Get delivery in the connected Sellsy account. |
| `deliveries.list` | `sellsy.api.deliveries.list` | `read` | Get all deliveries in the connected Sellsy account. |
| `deliveries.setSharing` | `sellsy.api.deliveries.setSharing` | `destructive` | Update delivery sharing in the connected Sellsy account. |
| `depositInvoices.compute` | `sellsy.api.depositInvoices.compute` | `read` | Compute a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.create` | `sellsy.api.depositInvoices.create` | `destructive` | Create a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. The field rows[x].tax_id no longer accepts non-compliant taxes. Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) A deposit invoice is rejected if its parent document is tax-inclusive and issued to a company. A deposit invoice is always tax-inclusive, so it inherits the restriction that applies to its parent. |
| `depositInvoices.get` | `sellsy.api.depositInvoices.get` | `read` | Get a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.getCreditNotes` | `sellsy.api.depositInvoices.getCreditNotes` | `read` | Get credit notes linked to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.getCustomFields` | `sellsy.api.depositInvoices.getCustomFields` | `read` | Get list of custom fields for a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.getFiles` | `sellsy.api.depositInvoices.getFiles` | `read` | List directories and files attached to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.getPayments` | `sellsy.api.depositInvoices.getPayments` | `read` | Get list of payments for an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.getSmartTags` | `sellsy.api.depositInvoices.getSmartTags` | `read` | Get smart tags for a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.linkPayments` | `sellsy.api.depositInvoices.linkPayments` | `destructive` | Link a payment to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.linkSmartTags` | `sellsy.api.depositInvoices.linkSmartTags` | `destructive` | Link a list of smart-tags to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.list` | `sellsy.api.depositInvoices.list` | `read` | List all deposit invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.prepare` | `sellsy.api.depositInvoices.prepare` | `destructive` | Prepare a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.quickCreate` | `sellsy.api.depositInvoices.quickCreate` | `destructive` | Create a deposit invoice quickly This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform When e-invoicing emission is active, a deposit invoice is rejected if its parent document is tax-inclusive and issued to a company. A deposit invoice is always tax-inclusive, so it inherits the restriction that applies to its parent. |
| `depositInvoices.searchDepositInvoices` | `sellsy.api.depositInvoices.searchDepositInvoices` | `read` | Search deposit invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.setSharing` | `sellsy.api.depositInvoices.setSharing` | `destructive` | Update deposit invoice sharing in the connected Sellsy account. |
| `depositInvoices.unlinkPayments` | `sellsy.api.depositInvoices.unlinkPayments` | `destructive` | Unlink a payment from a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.update` | `sellsy.api.depositInvoices.update` | `destructive` | Update a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform When e-invoicing emission is active, a deposit invoice is rejected if its parent document is tax-inclusive and issued to a company. A deposit invoice is always tax-inclusive, so it inherits the restriction that applies to its parent. |
| `depositInvoices.updateCustomFields` | `sellsy.api.depositInvoices.updateCustomFields` | `destructive` | Update list of custom fields for a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `depositInvoices.validate` | `sellsy.api.depositInvoices.validate` | `destructive` | Validate a deposit invoice, which is in draft status, into due status. After validation, the invoice can no longer be edited. You could provide a date if you want to change the invoice date. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `directories.create` | `sellsy.api.directories.create` | `write` | Create a new directory and attach it to the provided parent entity This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `directories.delete` | `sellsy.api.directories.delete` | `destructive` | Delete the directory and all items attached This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `directories.get` | `sellsy.api.directories.get` | `read` | Fetch directory informations This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `directories.getFiles` | `sellsy.api.directories.getFiles` | `read` | List directories and files belonging to a directory This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `directories.update` | `sellsy.api.directories.update` | `write` | Update a directory This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `discountInclTaxes.create` | `sellsy.api.discountInclTaxes.create` | `write` | Create a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `discountInclTaxes.delete` | `sellsy.api.discountInclTaxes.delete` | `destructive` | Delete a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `discountInclTaxes.get` | `sellsy.api.discountInclTaxes.get` | `read` | Get a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `discountInclTaxes.list` | `sellsy.api.discountInclTaxes.list` | `read` | Get discounts including taxes list This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `discountInclTaxes.update` | `sellsy.api.discountInclTaxes.update` | `write` | Update a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `documentLayouts.list` | `sellsy.api.documentLayouts.list` | `read` | Get all document layouts in the connected Sellsy account. |
| `documents.convertModels` | `sellsy.api.documents.convertModels` | `destructive` | Build the request body expected by document create endpoint with prefilled properties from the document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `documents.createModels` | `sellsy.api.documents.createModels` | `write` | Create a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. The field rows[x].tax_id no longer accepts non-compliant taxes. |
| `documents.deleteModels` | `sellsy.api.documents.deleteModels` | `destructive` | Delete a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `documents.getModel` | `sellsy.api.documents.getModel` | `read` | Get a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `documents.getModels` | `sellsy.api.documents.getModels` | `read` | Fetch a list of document models This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `documents.getModelsTags` | `sellsy.api.documents.getModelsTags` | `read` | Get available tags that could be used on a document model, as variable, that will be replaced when compute a concrete document. Tag could be used on subject and row's descriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `documents.searchModels` | `sellsy.api.documents.searchModels` | `read` | Search document models in the connected Sellsy account. |
| `documents.setSharingModels` | `sellsy.api.documents.setSharingModels` | `destructive` | Update document model sharing in the connected Sellsy account. |
| `documents.updateModels` | `sellsy.api.documents.updateModels` | `write` | Update a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. The field rows[x].tax_id no longer accepts non-compliant taxes. |
| `email.create` | `sellsy.api.email.create` | `destructive` | Send an email, available upon request only. |
| `email.getAuthenticate` | `sellsy.api.email.getAuthenticate` | `read` | Get DNS data for the domain extracted from the email. |
| `email.getEmailTemplate` | `sellsy.api.email.getEmailTemplate` | `read` | Get the details of your email template. Subject, content, attachments. |
| `email.getEmailTemplateWithContent` | `sellsy.api.email.getEmailTemplateWithContent` | `read` | Generate email content from template and context. |
| `email.getSystemTemplates` | `sellsy.api.email.getSystemTemplates` | `read` | Retrieve the related email template for a context identified by a string. Either the default one, or the content overloaded by the client \| Context \| Description \| Informations \| \| --- \| --- \| --- \| \| `document` \| Sends an email containing a document. \| *Requires a document provided in `contact` or `related` properties.* \| \| `proposal` \| Sends an email containing a proposal. \| *Requires a proposal provided in `contact` or `related` properties.* \| \| `manual_document_reminder` \| Sends a payment reminder to a user. \| *Requires a document provided in `contact` or `related` properties.* \| \| `gocardless_mandate_request` \| Invite a user to set up a direct debit mandate. \| *Requires the GoCardless plugin.* \|. |
| `email.getTemplates` | `sellsy.api.email.getTemplates` | `read` | Get list of your email templates in the connected Sellsy account. |
| `email.getTemplatesTags` | `sellsy.api.email.getTemplatesTags` | `read` | Get available tags that could be used on an email template, as variable, that will be replaced when compute an email. Tag could be used on subject and message. |
| `email.validateDomain` | `sellsy.api.email.validateDomain` | `destructive` | Validate email's DNS in the connected Sellsy account. |
| `emails.get` | `sellsy.api.emails.get` | `read` | Get Email in the connected Sellsy account. |
| `emails.getThreads` | `sellsy.api.emails.getThreads` | `read` | Get the emails list of a thread. |
| `estimates.cancelEsignEstimate` | `sellsy.api.estimates.cancelEsignEstimate` | `destructive` | Cancel electronic signature for estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.compute` | `sellsy.api.estimates.compute` | `read` | Compute an estimate in the connected Sellsy account. |
| `estimates.create` | `sellsy.api.estimates.create` | `write` | Create an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ). |
| `estimates.createSignature` | `sellsy.api.estimates.createSignature` | `destructive` | Create electronic signature for estimate You need to display signature on document ! This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.exportEstimates` | `sellsy.api.estimates.exportEstimates` | `destructive` | Export estimates in the connected Sellsy account. |
| `estimates.get` | `sellsy.api.estimates.get` | `read` | Get an estimate in the connected Sellsy account. |
| `estimates.getCustomFields` | `sellsy.api.estimates.getCustomFields` | `read` | Get list of custom fields for an Estimate. |
| `estimates.getEsignEstimate` | `sellsy.api.estimates.getEsignEstimate` | `read` | Get electronic signature for estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.getFavouriteFilters` | `sellsy.api.estimates.getFavouriteFilters` | `read` | List favourite filters for faster access to specific estimates > Favourite filters can be applied directly to estimate search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.getFiles` | `sellsy.api.estimates.getFiles` | `read` | List directories and files attached to an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.getPayments` | `sellsy.api.estimates.getPayments` | `read` | Get list of payments for an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.getSmartTags` | `sellsy.api.estimates.getSmartTags` | `read` | Get list of smart-tags for an estimate. |
| `estimates.linkDiscountInclTaxes` | `sellsy.api.estimates.linkDiscountInclTaxes` | `write` | Link a discount including taxes to an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.linkPayments` | `sellsy.api.estimates.linkPayments` | `destructive` | Link a payment to an estimate This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `estimates.linkSmartTags` | `sellsy.api.estimates.linkSmartTags` | `write` | Link a list of smart-tags to an estimate. |
| `estimates.list` | `sellsy.api.estimates.list` | `read` | Get all estimates in the connected Sellsy account. |
| `estimates.searchEstimates` | `sellsy.api.estimates.searchEstimates` | `read` | Search estimates in the connected Sellsy account. |
| `estimates.setSharing` | `sellsy.api.estimates.setSharing` | `destructive` | Update estimate sharing in the connected Sellsy account. |
| `estimates.unlinkDiscountInclTaxes` | `sellsy.api.estimates.unlinkDiscountInclTaxes` | `destructive` | Unlink a discount including taxes from an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `estimates.unlinkPayments` | `sellsy.api.estimates.unlinkPayments` | `destructive` | Unlink a payment from an estimate This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `estimates.update` | `sellsy.api.estimates.update` | `write` | Update an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ). |
| `estimates.updateCustomFields` | `sellsy.api.estimates.updateCustomFields` | `write` | Update list of custom fields for an estimate. |
| `estimates.updateStatus` | `sellsy.api.estimates.updateStatus` | `write` | Update an estimate status. |
| `files.delete` | `sellsy.api.files.delete` | `destructive` | Delete a file This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `files.get` | `sellsy.api.files.get` | `read` | Get a file This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `files.update` | `sellsy.api.files.update` | `write` | Move a file to a new directory. The target specified could be as either a folder or a direct entity, such as "company". This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `fiscalYears.list` | `sellsy.api.fiscalYears.list` | `read` | Get list of fiscal years of account. |
| `groups.list` | `sellsy.api.groups.list` | `read` | Get the list of staff groups. |
| `individuals.convert` | `sellsy.api.individuals.convert` | `destructive` | Convert prospect individual to client individual in the connected Sellsy account. |
| `individuals.create` | `sellsy.api.individuals.create` | `write` | Create an individual in the connected Sellsy account. |
| `individuals.createAddresses` | `sellsy.api.individuals.createAddresses` | `write` | Create an individual address in the connected Sellsy account. |
| `individuals.createPayments` | `sellsy.api.individuals.createPayments` | `destructive` | Record a payment on an individual This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `individuals.delete` | `sellsy.api.individuals.delete` | `destructive` | Delete Individual in the connected Sellsy account. |
| `individuals.deleteAddresses` | `sellsy.api.individuals.deleteAddresses` | `destructive` | Delete an individual address in the connected Sellsy account. |
| `individuals.get` | `sellsy.api.individuals.get` | `read` | Fetch individual informations. |
| `individuals.getAddresses` | `sellsy.api.individuals.getAddresses` | `read` | Get individual addresses in the connected Sellsy account. |
| `individuals.getContacts` | `sellsy.api.individuals.getContacts` | `read` | Get an individual contacts in the connected Sellsy account. |
| `individuals.getCustomFields` | `sellsy.api.individuals.getCustomFields` | `read` | Get list of custom fields for an individual. |
| `individuals.getFavouriteFilters` | `sellsy.api.individuals.getFavouriteFilters` | `read` | List favourite filters for faster access to specific individuals > Favourite filters can be applied directly to individual search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `individuals.getFiles` | `sellsy.api.individuals.getFiles` | `read` | List directories and files attached to an individual This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `individuals.getIndividualAddress` | `sellsy.api.individuals.getIndividualAddress` | `read` | Get an individual address in the connected Sellsy account. |
| `individuals.getSmartTags` | `sellsy.api.individuals.getSmartTags` | `read` | Get list of smart tags for an individual. |
| `individuals.linkSmartTags` | `sellsy.api.individuals.linkSmartTags` | `write` | Link a list of smart tag to an individual. |
| `individuals.list` | `sellsy.api.individuals.list` | `read` | Get a list of individuals. |
| `individuals.searchIndividuals` | `sellsy.api.individuals.searchIndividuals` | `read` | Search individuals in the connected Sellsy account. |
| `individuals.setSharing` | `sellsy.api.individuals.setSharing` | `destructive` | Update individual sharing in the connected Sellsy account. |
| `individuals.update` | `sellsy.api.individuals.update` | `write` | Update Individual informations. |
| `individuals.updateAddresses` | `sellsy.api.individuals.updateAddresses` | `write` | Update an individual address in the connected Sellsy account. |
| `individuals.updateCustomFields` | `sellsy.api.individuals.updateCustomFields` | `write` | Update list of custom fields for an individual. |
| `invoices.compute` | `sellsy.api.invoices.compute` | `read` | Compute an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.create` | `sellsy.api.invoices.create` | `destructive` | Create an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon. |
| `invoices.exportInvoices` | `sellsy.api.invoices.exportInvoices` | `destructive` | Export invoices in the connected Sellsy account. |
| `invoices.get` | `sellsy.api.invoices.get` | `read` | Get an invoice by ID This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.getCreditNotes` | `sellsy.api.invoices.getCreditNotes` | `read` | Get list of credit notes linked to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.getCustomFields` | `sellsy.api.invoices.getCustomFields` | `read` | Get list of custom fields for an invoice. |
| `invoices.getFavouriteFilters` | `sellsy.api.invoices.getFavouriteFilters` | `read` | List favourite filters for faster access to specific invoices > Favourite filters can be applied directly to invoice search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.getFiles` | `sellsy.api.invoices.getFiles` | `read` | List directories and files attached to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.getPayments` | `sellsy.api.invoices.getPayments` | `read` | Get list of payments for an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.getSmartTags` | `sellsy.api.invoices.getSmartTags` | `read` | Get list of smart-tags for an invoice. |
| `invoices.linkCreditNotes` | `sellsy.api.invoices.linkCreditNotes` | `destructive` | Link a credit note to an invoice for a specific amount. Returns `403` when the credit note has been refused by the e-invoicing platform (lifecycle status `210`, `213` or `501`); unlinking remains possible. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.linkDiscountInclTaxes` | `sellsy.api.invoices.linkDiscountInclTaxes` | `destructive` | Link a discount including taxes to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.linkPayments` | `sellsy.api.invoices.linkPayments` | `destructive` | Link a payment to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.linkSmartTags` | `sellsy.api.invoices.linkSmartTags` | `destructive` | Link a list of smart-tags to an invoice. |
| `invoices.list` | `sellsy.api.invoices.list` | `read` | Get a list of invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.searchInvoices` | `sellsy.api.invoices.searchInvoices` | `read` | Search invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.setSharing` | `sellsy.api.invoices.setSharing` | `destructive` | Update invoice sharing in the connected Sellsy account. |
| `invoices.unlinkCreditNotes` | `sellsy.api.invoices.unlinkCreditNotes` | `destructive` | Unlink a credit note from an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.unlinkDiscountInclTaxes` | `sellsy.api.invoices.unlinkDiscountInclTaxes` | `destructive` | Unlink a discount including from an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.unlinkPayments` | `sellsy.api.invoices.unlinkPayments` | `destructive` | Unlink a payment from an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `invoices.update` | `sellsy.api.invoices.update` | `destructive` | Update an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon. |
| `invoices.updateCustomFields` | `sellsy.api.invoices.updateCustomFields` | `destructive` | Update list of custom fields for an invoice. |
| `invoices.validate` | `sellsy.api.invoices.validate` | `destructive` | Validate an invoice, which is in draft status, into due status. After validation, the invoice can no longer be edited. You could provide a date if you want to change the invoice date. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `items.create` | `sellsy.api.items.create` | `write` | Create an item in the connected Sellsy account. |
| `items.createDeclinationsPriceExceptions` | `sellsy.api.items.createDeclinationsPriceExceptions` | `write` | Grant a price exception to a company or an individual on an item declination. A company or an individual can only be granted one exception per declination. |
| `items.createPriceExceptions` | `sellsy.api.items.createPriceExceptions` | `write` | Grant a price exception to a company or an individual on an item itself, even when the item is declined. A company or an individual can only be granted one exception on the item. |
| `items.delete` | `sellsy.api.items.delete` | `destructive` | Delete item in the connected Sellsy account. |
| `items.deleteDeclinationsPriceExceptions` | `sellsy.api.items.deleteDeclinationsPriceExceptions` | `destructive` | Revoke a price exception granted to a company or an individual on an item declination. |
| `items.deletePriceExceptions` | `sellsy.api.items.deletePriceExceptions` | `destructive` | Revoke a price exception granted to a company or an individual on an item itself. |
| `items.get` | `sellsy.api.items.get` | `read` | Get an item in the connected Sellsy account. |
| `items.getCustomFields` | `sellsy.api.items.getCustomFields` | `read` | Get list of custom fields for an item. Only `product` and `service` items can hold custom fields, the endpoint answers a 404 for `packaging` and `shipping` items. |
| `items.getDeclinations` | `sellsy.api.items.getDeclinations` | `read` | Get the declination's list. |
| `items.getDeclinationsPriceExceptions` | `sellsy.api.items.getDeclinationsPriceExceptions` | `read` | Get the list of the price exceptions granted to companies or individuals on an item declination. |
| `items.getDeclinationsPrices` | `sellsy.api.items.getDeclinationsPrices` | `read` | Get prices list for an item declination. |
| `items.getFavouriteFilters` | `sellsy.api.items.getFavouriteFilters` | `read` | List favourite filters for faster access to specific items > Favourite filters can be applied directly to item search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `items.getPriceExceptions` | `sellsy.api.items.getPriceExceptions` | `read` | Get the list of the price exceptions granted to companies or individuals on an item itself. The exceptions granted on its declinations are listed by the declination endpoint. |
| `items.getPrices` | `sellsy.api.items.getPrices` | `read` | Get prices list for an item. |
| `items.list` | `sellsy.api.items.list` | `read` | Items List in the connected Sellsy account. |
| `items.putPrices` | `sellsy.api.items.putPrices` | `destructive` | Update prices list for an item. |
| `items.searchBarcodes` | `sellsy.api.items.searchBarcodes` | `read` | Search barcodes in the connected Sellsy account. |
| `items.searchDeclinations` | `sellsy.api.items.searchDeclinations` | `read` | Search Declinations in the connected Sellsy account. |
| `items.searchDeclinationsPriceExceptions` | `sellsy.api.items.searchDeclinationsPriceExceptions` | `read` | Search the price exceptions granted to companies or individuals on an item declination. |
| `items.searchItems` | `sellsy.api.items.searchItems` | `read` | Search items in the connected Sellsy account. |
| `items.searchPriceExceptions` | `sellsy.api.items.searchPriceExceptions` | `read` | Search the price exceptions granted to companies or individuals on an item itself. |
| `items.update` | `sellsy.api.items.update` | `write` | Update an item in the connected Sellsy account. |
| `items.updateCustomFields` | `sellsy.api.items.updateCustomFields` | `write` | Update list of custom fields for an item. Only `product` and `service` items can hold custom fields, the endpoint answers a 404 for `packaging` and `shipping` items. |
| `items.updateDeclinationsPriceExceptions` | `sellsy.api.items.updateDeclinationsPriceExceptions` | `write` | Update a price exception granted to a company or an individual on an item declination. The exception is fully replaced by the payload. |
| `items.updatePriceExceptions` | `sellsy.api.items.updatePriceExceptions` | `write` | Update a price exception granted to a company or an individual on an item itself. The exception is fully replaced by the payload. |
| `languages.list` | `sellsy.api.languages.list` | `read` | Get the account languages in the connected Sellsy account. |
| `listings.exportExports` | `sellsy.api.listings.exportExports` | `destructive` | Export the exports for the current user, ordered by creation date. Warning: Highly sensitive route. This endpoint will return a list of all exports created, regardless of the data domain (invoicing, CRM, accounting, etc.). Granting access to this scope may expose confidential or broad business data. Please authorize with extreme caution and ensure you fully understand the associated risks. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `listings.getExports` | `sellsy.api.listings.getExports` | `read` | Get the current status of the export by its Identifier. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `listings.listExports` | `sellsy.api.listings.listExports` | `read` | List all exports for the current user, ordered by creation date. Warning: Highly sensitive route. This endpoint will return a list of all exports created, regardless of the data domain (invoicing, CRM, accounting, etc.). Granting access to this scope may expose confidential or broad business data. Please authorize with extreme caution and ensure you fully understand the associated risks. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `listings.rescheduleExports` | `sellsy.api.listings.rescheduleExports` | `destructive` | Reschedule a previously failed or completed export. This creates a new export with the same configuration and triggers it. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `listings.searchExports` | `sellsy.api.listings.searchExports` | `read` | Search exports for the current user, ordered by creation date. Warning: Highly sensitive route. This endpoint will return a list of all exports created, regardless of the data domain (invoicing, CRM, accounting, etc.). Granting access to this scope may expose confidential or broad business data. Please authorize with extreme caution and ensure you fully understand the associated risks. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `listings.updateExports` | `sellsy.api.listings.updateExports` | `write` | Update the export This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `notifications.create` | `sellsy.api.notifications.create` | `read` | Search notifications related to current user. |
| `notifications.delete` | `sellsy.api.notifications.delete` | `destructive` | Delete notification in the connected Sellsy account. |
| `notifications.getSettings` | `sellsy.api.notifications.getSettings` | `read` | Get Notifications settings in the connected Sellsy account. |
| `notifications.list` | `sellsy.api.notifications.list` | `read` | Get notifications related to current user. |
| `notifications.markMarkAllAsRead` | `sellsy.api.notifications.markMarkAllAsRead` | `write` | Mark all unread notifications as read in the connected Sellsy account. |
| `notifications.markMarkAsRead` | `sellsy.api.notifications.markMarkAsRead` | `write` | Mark a notification as read or unread. |
| `notifications.putSettings` | `sellsy.api.notifications.putSettings` | `write` | Update Notifications settings in the connected Sellsy account. |
| `ocr.getPurInvoice` | `sellsy.api.ocr.getPurInvoice` | `read` | Get list of OCR documents for purchase invoices. |
| `ocr.getPurInvoiceMetas` | `sellsy.api.ocr.getPurInvoiceMetas` | `read` | Get Metadata for purchase invoice OCR in the connected Sellsy account. |
| `ocr.searchPurInvoice` | `sellsy.api.ocr.searchPurInvoice` | `read` | Search OCR document of purchase invoices. |
| `opportunities.create` | `sellsy.api.opportunities.create` | `write` | Create an opportunity in the connected Sellsy account. |
| `opportunities.delete` | `sellsy.api.opportunities.delete` | `destructive` | Delete an Opportunity in the connected Sellsy account. |
| `opportunities.exportOpportunities` | `sellsy.api.opportunities.exportOpportunities` | `destructive` | Export opportunities in the connected Sellsy account. |
| `opportunities.get` | `sellsy.api.opportunities.get` | `read` | Get Opportunity in the connected Sellsy account. |
| `opportunities.getCategories` | `sellsy.api.opportunities.getCategories` | `read` | Get list of opportunities categories. |
| `opportunities.getCategoriesSources` | `sellsy.api.opportunities.getCategoriesSources` | `read` | Get list of opportunity category sources. |
| `opportunities.getCustomFields` | `sellsy.api.opportunities.getCustomFields` | `read` | Get list of custom fields for an opportunity. |
| `opportunities.getFavouriteFilters` | `sellsy.api.opportunities.getFavouriteFilters` | `read` | List favourite filters for faster access to specific opportunities > Favourite filters can be applied directly to opportunity search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `opportunities.getFiles` | `sellsy.api.opportunities.getFiles` | `read` | List directories and files attached to an opportunity This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `opportunities.getOpportunitiesCategory` | `sellsy.api.opportunities.getOpportunitiesCategory` | `read` | Get Opportunities Category in the connected Sellsy account. |
| `opportunities.getPipelines` | `sellsy.api.opportunities.getPipelines` | `read` | Get list of opportunity pipelines. |
| `opportunities.getPipelinesSteps` | `sellsy.api.opportunities.getPipelinesSteps` | `read` | Get list of opportunity pipeline steps. |
| `opportunities.getSmartTags` | `sellsy.api.opportunities.getSmartTags` | `read` | Get list of smart-tags for an opportunity. |
| `opportunities.getSources` | `sellsy.api.opportunities.getSources` | `read` | Get list of opportunity sources. |
| `opportunities.linkSmartTags` | `sellsy.api.opportunities.linkSmartTags` | `write` | Link a list of smart-tags to an opportunity. |
| `opportunities.list` | `sellsy.api.opportunities.list` | `read` | Get list of opportunities. |
| `opportunities.patchOpportunity` | `sellsy.api.opportunities.patchOpportunity` | `write` | Partially update an Opportunity on specific properties. Complex relationships (related, source, contacts, staffs, etc.) are not supported in PATCH. All fields are optional - only provided fields will be validated and updated. |
| `opportunities.searchOpportunities` | `sellsy.api.opportunities.searchOpportunities` | `read` | Search Opportunities in the connected Sellsy account. |
| `opportunities.searchPipelines` | `sellsy.api.opportunities.searchPipelines` | `read` | Search Opportunity Pipelines in the connected Sellsy account. |
| `opportunities.searchPipelinesSteps` | `sellsy.api.opportunities.searchPipelinesSteps` | `read` | Search Opportunity Pipeline Steps in the connected Sellsy account. |
| `opportunities.searchSources` | `sellsy.api.opportunities.searchSources` | `read` | Search Opportunity Sources in the connected Sellsy account. |
| `opportunities.searchSteps` | `sellsy.api.opportunities.searchSteps` | `read` | Search All Opportunity Pipeline Steps in the connected Sellsy account. |
| `opportunities.setSharing` | `sellsy.api.opportunities.setSharing` | `destructive` | Update opportunity sharing in the connected Sellsy account. |
| `opportunities.update` | `sellsy.api.opportunities.update` | `write` | Update Opportunity informations. |
| `opportunities.updateCustomFields` | `sellsy.api.opportunities.updateCustomFields` | `write` | Update list of custom fields for an opportunity. |
| `opportunities.updateStepRank` | `sellsy.api.opportunities.updateStepRank` | `write` | Update opportunity's rank in its pipeline step or in a new step > To apply new rank according to the sibling, we consider to be in the default ascending sort on opportunities rank. |
| `orders.cancelEsignOrder` | `sellsy.api.orders.cancelEsignOrder` | `destructive` | Cancel electronic signature for order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.compute` | `sellsy.api.orders.compute` | `read` | Compute an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.create` | `sellsy.api.orders.create` | `write` | Create an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ). |
| `orders.createSignature` | `sellsy.api.orders.createSignature` | `destructive` | Create electronic signature for order You need to display signature on document ! This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.get` | `sellsy.api.orders.get` | `read` | Get an order by ID This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.getCustomFields` | `sellsy.api.orders.getCustomFields` | `read` | Get list of custom fields for an order. |
| `orders.getEsignOrder` | `sellsy.api.orders.getEsignOrder` | `read` | Get electronic signature for order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.getFavouriteFilters` | `sellsy.api.orders.getFavouriteFilters` | `read` | List favourite filters for faster access to specific orders > Favourite filters can be applied directly to order search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.getFiles` | `sellsy.api.orders.getFiles` | `read` | List directories and files attached to an orders This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.getPayments` | `sellsy.api.orders.getPayments` | `read` | Get list of payments for an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.getSmartTags` | `sellsy.api.orders.getSmartTags` | `read` | Get list of smart tags for an order. |
| `orders.linkDiscountInclTaxes` | `sellsy.api.orders.linkDiscountInclTaxes` | `write` | Link a discount including taxes to an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.linkPayments` | `sellsy.api.orders.linkPayments` | `destructive` | Link a payment to an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.linkSmartTags` | `sellsy.api.orders.linkSmartTags` | `write` | Link a list of smart tag to an order. |
| `orders.list` | `sellsy.api.orders.list` | `read` | Get all orders This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.searchOrders` | `sellsy.api.orders.searchOrders` | `read` | Search orders This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.setSharing` | `sellsy.api.orders.setSharing` | `destructive` | Update order sharing in the connected Sellsy account. |
| `orders.unlinkDiscountInclTaxes` | `sellsy.api.orders.unlinkDiscountInclTaxes` | `destructive` | Unlink a discount including taxes from an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.unlinkPayments` | `sellsy.api.orders.unlinkPayments` | `destructive` | Unlink a payment from an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `orders.update` | `sellsy.api.orders.update` | `write` | Update a given order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ). |
| `orders.updateCustomFields` | `sellsy.api.orders.updateCustomFields` | `write` | Update list of custom fields for an order. |
| `payments.create` | `sellsy.api.payments.create` | `read` | Search through payments This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `payments.delete` | `sellsy.api.payments.delete` | `destructive` | Delete a payment that is not linked to a document This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `payments.get` | `sellsy.api.payments.get` | `read` | Get a payment This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `payments.getMethods` | `sellsy.api.payments.getMethods` | `read` | List of all payment methods. |
| `payments.getPaymentMethods` | `sellsy.api.payments.getPaymentMethods` | `read` | List of all payment methods in the connected Sellsy account. |
| `payments.list` | `sellsy.api.payments.list` | `read` | Get a list of payments This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks. |
| `payments.searchMethods` | `sellsy.api.payments.searchMethods` | `read` | Search method of payment. |
| `paymentTerms.list` | `sellsy.api.paymentTerms.list` | `read` | List payment terms in the connected Sellsy account. |
| `phoneCalls.create` | `sellsy.api.phoneCalls.create` | `write` | Create a phonecall in the connected Sellsy account. |
| `phoneCalls.delete` | `sellsy.api.phoneCalls.delete` | `destructive` | Delete a phoneCall in the connected Sellsy account. |
| `phoneCalls.get` | `sellsy.api.phoneCalls.get` | `read` | Get a phoneCall in the connected Sellsy account. |
| `phoneCalls.list` | `sellsy.api.phoneCalls.list` | `read` | Get a list of phoneCalls. |
| `phoneCalls.searchPhoneCalls` | `sellsy.api.phoneCalls.searchPhoneCalls` | `read` | Search a list of phoneCalls. |
| `phoneCalls.update` | `sellsy.api.phoneCalls.update` | `write` | Update a phoneCall in the connected Sellsy account. |
| `profiles.list` | `sellsy.api.profiles.list` | `read` | Profiles list in the connected Sellsy account. |
| `proformaInvoices.getCustomFields` | `sellsy.api.proformaInvoices.getCustomFields` | `read` | Get list of custom fields for a Proforma Invoice. |
| `proformaInvoices.setSharing` | `sellsy.api.proformaInvoices.setSharing` | `destructive` | Update proforma invoice sharing in the connected Sellsy account. |
| `progressInvoices.compute` | `sellsy.api.progressInvoices.compute` | `read` | Compute progress invoices rows and totals. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `progressInvoices.create` | `sellsy.api.progressInvoices.create` | `destructive` | Create a Progress invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ). |
| `progressInvoices.setSharing` | `sellsy.api.progressInvoices.setSharing` | `destructive` | Update progress invoice sharing in the connected Sellsy account. |
| `progressInvoices.update` | `sellsy.api.progressInvoices.update` | `destructive` | Update a progress invoice. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ). |
| `proposals.cancelEsignProposalDocument` | `sellsy.api.proposals.cancelEsignProposalDocument` | `destructive` | Cancel electronic signature for proposal document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.createSignatureDocuments` | `sellsy.api.proposals.createSignatureDocuments` | `destructive` | Create electronic signature for proposal document You need to add a signature block on document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.generateModelsGenerateDocument` | `sellsy.api.proposals.generateModelsGenerateDocument` | `destructive` | Generate a proposal document from a proposal model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.getDocuments` | `sellsy.api.proposals.getDocuments` | `read` | Get a proposal document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.getEsignProposalDocument` | `sellsy.api.proposals.getEsignProposalDocument` | `read` | Get electronic signature for proposal document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.getModels` | `sellsy.api.proposals.getModels` | `read` | List all proposal models This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.getProposalModel` | `sellsy.api.proposals.getProposalModel` | `read` | Get a proposal model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `proposals.searchModels` | `sellsy.api.proposals.searchModels` | `read` | Search proposal models This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `quotas.get` | `sellsy.api.quotas.get` | `read` | Get Quotas in the connected Sellsy account. |
| `rateCategories.create` | `sellsy.api.rateCategories.create` | `write` | Create rate category in the connected Sellsy account. |
| `rateCategories.delete` | `sellsy.api.rateCategories.delete` | `destructive` | Delete Rate category in the connected Sellsy account. |
| `rateCategories.get` | `sellsy.api.rateCategories.get` | `read` | Get rate category in the connected Sellsy account. |
| `rateCategories.list` | `sellsy.api.rateCategories.list` | `read` | Get list of rate categories. |
| `rateCategories.update` | `sellsy.api.rateCategories.update` | `write` | Update a rate category in the connected Sellsy account. |
| `scopes.getTree` | `sellsy.api.scopes.getTree` | `read` | Get Scopes Tree in the connected Sellsy account. |
| `scopes.list` | `sellsy.api.scopes.list` | `read` | Scopes List in the connected Sellsy account. |
| `search.list` | `sellsy.api.search.list` | `read` | Search in the connected Sellsy account. |
| `settings.getAccountingCharts` | `sellsy.api.settings.getAccountingCharts` | `read` | Get accounting charts settings in the connected Sellsy account. |
| `settings.getEmail` | `sellsy.api.settings.getEmail` | `read` | Get email settings in the connected Sellsy account. |
| `settings.getEmailTags` | `sellsy.api.settings.getEmailTags` | `read` | Get available tags for email signature settings in the connected Sellsy account. |
| `settings.getSubscription` | `sellsy.api.settings.getSubscription` | `read` | Retrieve the details of my Sellsy subscription. |
| `settings.putAccountingCharts` | `sellsy.api.settings.putAccountingCharts` | `write` | Update accounting charts settings in the connected Sellsy account. |
| `settings.putEmail` | `sellsy.api.settings.putEmail` | `write` | Update email settings in the connected Sellsy account. |
| `smartTags.delete` | `sellsy.api.smartTags.delete` | `destructive` | Delete a smart tags Note that deleting a smart tags will also remove it's presence on any object he was linked to. To unlink a smart-tag (without deleting it), please use the "Link smart-tags to ..." endpoint. |
| `smartTags.list` | `sellsy.api.smartTags.list` | `read` | Autocompled for smart tags. |
| `staffs.create` | `sellsy.api.staffs.create` | `write` | Create a staff in the connected Sellsy account. |
| `staffs.deleteLicenses` | `sellsy.api.staffs.deleteLicenses` | `destructive` | Delete licenses in the connected Sellsy account. |
| `staffs.get` | `sellsy.api.staffs.get` | `read` | Get Staff in the connected Sellsy account. |
| `staffs.list` | `sellsy.api.staffs.list` | `read` | Get a list of staffs. The response may contain only your own staff, depending on your subscription plan. |
| `staffs.putLicenses` | `sellsy.api.staffs.putLicenses` | `destructive` | Put staff licenses. Need to pass all existing licenses if you want to keep licenses. |
| `staffs.searchStaffs` | `sellsy.api.staffs.searchStaffs` | `read` | Search list of staffs. The response may contain only your own staff, depending on your subscription plan. |
| `staffs.update` | `sellsy.api.staffs.update` | `write` | Update staff informations. |
| `subscriptions.create` | `sellsy.api.subscriptions.create` | `destructive` | Create a subscription This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.delete` | `sellsy.api.subscriptions.delete` | `destructive` | Delete a subscription and all future payment installments This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.deletePaymentInstallments` | `sellsy.api.subscriptions.deletePaymentInstallments` | `destructive` | Deletes a single pending payment installment. Only payment installments that have not yet generated an invoice can be deleted. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.get` | `sellsy.api.subscriptions.get` | `read` | Get a subscription This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.getPaymentInstallments` | `sellsy.api.subscriptions.getPaymentInstallments` | `read` | Get all payment installments of subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.list` | `sellsy.api.subscriptions.list` | `read` | Fetch list of subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.patchPaymentInstallments` | `sellsy.api.subscriptions.patchPaymentInstallments` | `destructive` | Allows to add a certain number of payment installment to an existing subscription. The new payment installment will take the frequency defined on the subscription and will follow the date of the last existing payment installment. When that date is in the past, the series is moved forward to its first future date, which revives a completed subscription. A subscription cannot exceed 500 payment installments, generated ones included. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.searchPaymentInstallments` | `sellsy.api.subscriptions.searchPaymentInstallments` | `read` | Search payment installments of subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.searchSubscriptions` | `sellsy.api.subscriptions.searchSubscriptions` | `read` | Search subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.update` | `sellsy.api.subscriptions.update` | `destructive` | Update a subscription. The fields `model` and `conditions` cannot be modified. Only the contact of `related` can be updated: the client of the subscription cannot be changed. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `subscriptions.updatePaymentInstallments` | `sellsy.api.subscriptions.updatePaymentInstallments` | `destructive` | Updates the date and/or the sending mode of a pending payment installment. Only payment installments that have not yet generated an invoice can be updated. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. |
| `tasks.create` | `sellsy.api.tasks.create` | `write` | Create a task in the connected Sellsy account. |
| `tasks.delete` | `sellsy.api.tasks.delete` | `destructive` | Delete a task in the connected Sellsy account. |
| `tasks.get` | `sellsy.api.tasks.get` | `read` | Get a task in the connected Sellsy account. |
| `tasks.getLabels` | `sellsy.api.tasks.getLabels` | `read` | Get all tasks labels available. |
| `tasks.list` | `sellsy.api.tasks.list` | `read` | Tasks List in the connected Sellsy account. |
| `tasks.searchTasks` | `sellsy.api.tasks.searchTasks` | `read` | Search Tasks in the connected Sellsy account. |
| `tasks.update` | `sellsy.api.tasks.update` | `write` | Update a task in the connected Sellsy account. |
| `taxes.create` | `sellsy.api.taxes.create` | `write` | Create a tax Important: Due to e-invoicing regulations, tax creation with rate 0 is no longer allowed. Use exempted tax types instead. ( Managing VAT for electronic invoicing ). |
| `taxes.delete` | `sellsy.api.taxes.delete` | `destructive` | Delete tax in the connected Sellsy account. |
| `taxes.get` | `sellsy.api.taxes.get` | `read` | Get Tax in the connected Sellsy account. |
| `taxes.getAccountingCodes` | `sellsy.api.taxes.getAccountingCodes` | `read` | Get list of accounting codes. |
| `taxes.getTaxAccountingChart` | `sellsy.api.taxes.getTaxAccountingChart` | `read` | Get tax accounting codes. |
| `taxes.list` | `sellsy.api.taxes.list` | `read` | Taxes list in the connected Sellsy account. |
| `taxes.searchTaxes` | `sellsy.api.taxes.searchTaxes` | `read` | Search taxes in the connected Sellsy account. |
| `taxes.update` | `sellsy.api.taxes.update` | `write` | Update Tax informations Important: Due to e-invoicing regulations, tax creation with rate 0 is no longer allowed. Use exempted tax types instead. ( Managing VAT for electronic invoicing ). |
| `taxes.updateAccountingCodes` | `sellsy.api.taxes.updateAccountingCodes` | `write` | Update tax accounting codes in the connected Sellsy account. |
| `teams.list` | `sellsy.api.teams.list` | `read` | Team List in the connected Sellsy account. |
| `timeline.create` | `sellsy.api.timeline.create` | `read` | Search in timeline activity of an object. |
| `units.list` | `sellsy.api.units.list` | `read` | Get all units of the corp. |
| `webhooks.create` | `sellsy.api.webhooks.create` | `destructive` | Create Webhook in the connected Sellsy account. |
| `webhooks.delete` | `sellsy.api.webhooks.delete` | `destructive` | Delete Webhook in the connected Sellsy account. |
| `webhooks.get` | `sellsy.api.webhooks.get` | `read` | Get Webhook in the connected Sellsy account. |
| `webhooks.getEvents` | `sellsy.api.webhooks.getEvents` | `read` | List all events' name available for a webhook. |
| `webhooks.list` | `sellsy.api.webhooks.list` | `read` | Get Webhooks in the connected Sellsy account. |
| `webhooks.searchWebhooks` | `sellsy.api.webhooks.searchWebhooks` | `read` | Search Webhooks in the connected Sellsy account. |
| `webhooks.update` | `sellsy.api.webhooks.update` | `destructive` | Update Webhook informations. |

## Auth

OAuth 2.0 client credentials from Personal API access.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sellsy

## License

Apache-2.0
