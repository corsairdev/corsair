# @corsair-dev/salesmate

Manage Salesmate contacts, companies, deals, activities, products, lookup fields, custom records and notes.

## Install

```bash
pnpm add @corsair-dev/salesmate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.addAnActivity` | `salesmate.api.activity.addAnActivity` | `destructive` | Add an activity |
| `activity.deleteAnActivity` | `salesmate.api.activity.deleteAnActivity` | `destructive` | Delete an activity |
| `activity.getAnActivity` | `salesmate.api.activity.getAnActivity` | `read` | Get an activity |
| `activity.searchAnActivity` | `salesmate.api.activity.searchAnActivity` | `read` | Search an activity |
| `activity.updateAnActivity` | `salesmate.api.activity.updateAnActivity` | `destructive` | Update an activity |
| `activityNotes.addNewNote` | `salesmate.api.activityNotes.addNewNote` | `write` | Add new Note |
| `activityNotes.deleteANote` | `salesmate.api.activityNotes.deleteANote` | `destructive` | Delete a note |
| `activityNotes.pinANote` | `salesmate.api.activityNotes.pinANote` | `write` | Pin a note |
| `activityNotes.unPinANote` | `salesmate.api.activityNotes.unPinANote` | `write` | Un-pin a note |
| `activityNotes.updateANote` | `salesmate.api.activityNotes.updateANote` | `write` | Update a note |
| `company.addACompany` | `salesmate.api.company.addACompany` | `write` | Add a company |
| `company.deleteACompany` | `salesmate.api.company.deleteACompany` | `destructive` | Delete a company |
| `company.getACompany` | `salesmate.api.company.getACompany` | `read` | Get a Company |
| `company.searchACompany` | `salesmate.api.company.searchACompany` | `read` | Search a Company |
| `company.updateACompany` | `salesmate.api.company.updateACompany` | `write` | Update a company |
| `companyNotes.createNewNote` | `salesmate.api.companyNotes.createNewNote` | `write` | create new note |
| `companyNotes.deleteNote` | `salesmate.api.companyNotes.deleteNote` | `destructive` | Delete note |
| `companyNotes.pinNote` | `salesmate.api.companyNotes.pinNote` | `write` | pin note |
| `companyNotes.unPinNote` | `salesmate.api.companyNotes.unPinNote` | `write` | un-pin note |
| `companyNotes.updateNote` | `salesmate.api.companyNotes.updateNote` | `write` | Update note |
| `contact.addAContact` | `salesmate.api.contact.addAContact` | `write` | Add a contact |
| `contact.deleteAContact` | `salesmate.api.contact.deleteAContact` | `destructive` | Delete a contact |
| `contact.getAContact` | `salesmate.api.contact.getAContact` | `read` | Get a Contact |
| `contact.searchContacts` | `salesmate.api.contact.searchContacts` | `read` | Search contacts |
| `contact.updateAContact` | `salesmate.api.contact.updateAContact` | `write` | Update a contact |
| `contactNotes.addNewNote` | `salesmate.api.contactNotes.addNewNote` | `write` | add new note |
| `contactNotes.deleteNote` | `salesmate.api.contactNotes.deleteNote` | `destructive` | Delete Note |
| `contactNotes.pinNoteInContact` | `salesmate.api.contactNotes.pinNoteInContact` | `write` | pin note in contact |
| `contactNotes.unPinNoteInContact` | `salesmate.api.contactNotes.unPinNoteInContact` | `write` | un-pin note in contact |
| `contactNotes.updateNote` | `salesmate.api.contactNotes.updateNote` | `write` | Update Note |
| `customModule.createACustomModuleRecord` | `salesmate.api.customModule.createACustomModuleRecord` | `write` | Create a Custom Module Record |
| `customModule.deleteACustomModuleRecord` | `salesmate.api.customModule.deleteACustomModuleRecord` | `destructive` | Delete a Custom Module Record |
| `customModule.getACustomModuleRecordDetails` | `salesmate.api.customModule.getACustomModuleRecordDetails` | `read` | Get a Custom Module Record Details |
| `customModule.searchACustomModuleRecord` | `salesmate.api.customModule.searchACustomModuleRecord` | `read` | Search a Custom Module Record |
| `customModule.updateACustomModuleRecord` | `salesmate.api.customModule.updateACustomModuleRecord` | `write` | Update a Custom Module Record |
| `customModulesTicketQuotesNote.addNewNote` | `salesmate.api.customModulesTicketQuotesNote.addNewNote` | `write` | Add new note |
| `customModulesTicketQuotesNote.deleteANote` | `salesmate.api.customModulesTicketQuotesNote.deleteANote` | `destructive` | Delete a note |
| `customModulesTicketQuotesNote.pinANote` | `salesmate.api.customModulesTicketQuotesNote.pinANote` | `write` | Pin a note |
| `customModulesTicketQuotesNote.unPinANote` | `salesmate.api.customModulesTicketQuotesNote.unPinANote` | `write` | Un-pin a note |
| `customModulesTicketQuotesNote.updateANote` | `salesmate.api.customModulesTicketQuotesNote.updateANote` | `write` | Update a note |
| `deal.addADeal` | `salesmate.api.deal.addADeal` | `write` | Add a deal |
| `deal.deleteADeal` | `salesmate.api.deal.deleteADeal` | `destructive` | Delete a deal |
| `deal.getADeal` | `salesmate.api.deal.getADeal` | `read` | Get a deal |
| `deal.searchADeal` | `salesmate.api.deal.searchADeal` | `read` | Search a deal |
| `deal.updateADeal` | `salesmate.api.deal.updateADeal` | `write` | Update a deal |
| `dealNotes.addNewNote` | `salesmate.api.dealNotes.addNewNote` | `write` | Add new note |
| `dealNotes.deleteANote` | `salesmate.api.dealNotes.deleteANote` | `destructive` | Delete a note |
| `dealNotes.pinANote` | `salesmate.api.dealNotes.pinANote` | `write` | Pin a note |
| `dealNotes.unPinANote` | `salesmate.api.dealNotes.unPinANote` | `write` | Un-pin a note |
| `dealNotes.updateANote` | `salesmate.api.dealNotes.updateANote` | `write` | Update a note |
| `lookUpFields.addUpdateMultipleLookupField` | `salesmate.api.lookUpFields.addUpdateMultipleLookupField` | `write` | Add/Update Multiple Lookup field |
| `lookUpFields.addUpdateSingleLookupField` | `salesmate.api.lookUpFields.addUpdateSingleLookupField` | `write` | Add/Update Single lookup field |
| `lookUpFields.fetchDetailsOfALookupField` | `salesmate.api.lookUpFields.fetchDetailsOfALookupField` | `read` | Fetch Details of a Lookup Field |
| `moduleIds.getModuleIDs` | `salesmate.api.moduleIds.getModuleIDs` | `read` | Get Module IDs |
| `notes.getAllNotesOfARecord` | `salesmate.api.notes.getAllNotesOfARecord` | `read` | Get All Notes of a record |
| `notes.getNoteAttachment` | `salesmate.api.notes.getNoteAttachment` | `read` | Get Note Attachment |
| `notes.getNotesDetailsById` | `salesmate.api.notes.getNotesDetailsById` | `read` | Get notes details by id |
| `products.addAProduct` | `salesmate.api.products.addAProduct` | `write` | Add a product |
| `products.addProductWithVariant` | `salesmate.api.products.addProductWithVariant` | `write` | Add product with variant |
| `products.deleteAProduct` | `salesmate.api.products.deleteAProduct` | `destructive` | Delete a product |
| `products.deleteMultipleProductsInBulk` | `salesmate.api.products.deleteMultipleProductsInBulk` | `destructive` | Delete multiple products in bulk |
| `products.searchAProduct` | `salesmate.api.products.searchAProduct` | `read` | Search a product |
| `products.updateAProduct` | `salesmate.api.products.updateAProduct` | `write` | Update a product |
| `user.getActiveUsers` | `salesmate.api.user.getActiveUsers` | `read` | Get Active Users |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/salesmate

## License

Apache-2.0
