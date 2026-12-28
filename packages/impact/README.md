# @corsair-dev/impact

impact.com plugin for Corsair: affiliate programs, partners, actions, deals and reports.

## Install

```bash
pnpm add @corsair-dev/impact
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agencyAccount.get` | `impact.api.agencyAccount.get` | `read` | Read the company profile of the agency. The tax ID shows its last 4 characters only. |
| `agencyAccount.update` | `impact.api.agencyAccount.update` | `destructive` | Change the company profile of the agency, such as its phone number or billing address. Fields you leave out stay. A tax ID is not taken here. |
| `agencyBrands.get` | `impact.api.agencyBrands.get` | `read` | Read one brand the agency works for. |
| `agencyBrands.list` | `impact.api.agencyBrands.list` | `read` | List the brands the agency works for. Every brand call takes such an ID as BrandId. The address in it that signs in as the brand is left out. |
| `agencyCompliance.getResults` | `impact.api.agencyCompliance.getResults` | `read` | Read the result for each page once the check is COMPLETED. |
| `agencyCompliance.getStatus` | `impact.api.agencyCompliance.getStatus` | `read` | Read how far a check of pages is. |
| `agencyCompliance.submit` | `impact.api.agencyCompliance.submit` | `destructive` | Have pages checked for the rules of a program. With Monitored true impact.com keeps checking them, as often as Cadence says. AdvertiserId and CampaignId name the brand and the program. The end of QueuedUri is the ID for agencyCompliance.getStatus. Keep it, because no list shows it again. A reply without one was accepted too, so do not send it again: ask impact.com. |
| `brandAccount.get` | `impact.api.brandAccount.get` | `read` | Read the company profile of the brand, with addresses and contacts. The tax ID shows its last 4 characters only. |
| `brandAccount.getLegalEntity` | `impact.api.brandAccount.getLegalEntity` | `read` | Read one legal entity of the brand. |
| `brandAccount.listLegalEntities` | `impact.api.brandAccount.listLegalEntities` | `read` | List the legal entities of the brand with their billing address and tax details. |
| `brandAccount.update` | `impact.api.brandAccount.update` | `destructive` | Change the company profile of the brand, such as its phone number or billing address. Fields you leave out stay. The tax ID can only be changed in impact.com. |
| `brandActions.get` | `impact.api.brandActions.get` | `read` | Read one action. |
| `brandActions.getItem` | `impact.api.brandActions.getItem` | `read` | Read one line of an action. A SKU with a space or a slash cannot be read here: brandActions.listItems has all lines. |
| `brandActions.getUpdate` | `impact.api.brandActions.getUpdate` | `read` | Read one change of an action. |
| `brandActions.list` | `impact.api.brandActions.list` | `read` | List the actions of a program, such as sales and leads that partners drove, with payouts and state. Without StartDate and EndDate only the last 7 days come back. Give both or none, at most 45 days apart and not more than 3 years ago. They look at the day of the last update, not of the sale. |
| `brandActions.listItems` | `impact.api.brandActions.listItems` | `read` | List the lines of an action. |
| `brandActions.listUpdates` | `impact.api.brandActions.listUpdates` | `read` | List what changed on actions, such as corrections and reversals. Without StartDate and EndDate only the last 7 days come back. Give both or none, at most 45 days apart and not more than 3 years ago. They look at the day of the last update, not of the sale. |
| `brandActions.reverse` | `impact.api.brandActions.reverse` | `destructive` | Reverse an action before its locking date, so that the payout that is pending for it is cancelled. A payout that is due already is not taken back, and an action that follows from this one can stay and still be paid. The partner sees the reason. Until it locks it can be restored in impact.com, not here. impact.com works on it in the background: look at ErrorType and ErrorReason in brandSubmissions.get, because Complete alone does not mean that it worked. A reply without QueuedUri was accepted too: look for it in brandSubmissions.list, and do not send it again. |
| `brandActions.update` | `impact.api.brandActions.update` | `destructive` | Correct an action or one line of it, before its locking date. Every change, a note too, works the payout out again with the contract that is active now. Amount is the new total of the order in whole units of the currency the action was reported in: 0 reverses the action and the partner gets nothing. For one line give Sku with its new Quantity and Amount. A DispositionCode of your own can approve or reject the action, and with open-ended locking a correction of the whole order always does one of the two. The partner sees the change and its reason, such as CONS_FRAUD. An action takes 1,000 corrections at most. Payouts for a task cannot be corrected, only reversed. impact.com works on it in the background: look at ErrorType and ErrorReason in brandSubmissions.get, because Complete alone does not mean that it worked. A reply without QueuedUri was accepted too: look for it in brandSubmissions.list, and do not send it again. |
| `brandAds.create` | `impact.api.brandAds.create` | `destructive` | Create a banner, text link or coupon ad. Partners can see and use it. Without TargetMediaPartners or TargetMediaPartnerGroups all partners get it. How impact.com reads several IDs there is not documented, so read the ad again with brandAds.get. |
| `brandAds.get` | `impact.api.brandAds.get` | `read` | Read one ad with its tracking code. |
| `brandAds.list` | `impact.api.brandAds.list` | `read` | List the ads of the brand, newest first. |
| `brandAds.update` | `impact.api.brandAds.update` | `destructive` | Change an ad that partners use. impact.com asks for name, program, type and language each time, so read the ad first. The reference does not say what happens to other fields you leave out, so read it again afterwards. |
| `brandCatalogItems.create` | `impact.api.brandCatalogItems.create` | `destructive` | Add a product to a catalog. ProductBid is what a partner is paid for a sale of it. Partners see it at once in the catalog. |
| `brandCatalogItems.delete` | `impact.api.brandCatalogItems.delete` | `destructive` | Delete a product from a catalog. It cannot be undone. |
| `brandCatalogItems.get` | `impact.api.brandCatalogItems.get` | `read` | Read one product of a catalog. |
| `brandCatalogItems.list` | `impact.api.brandCatalogItems.list` | `read` | List or search the products of a catalog. No more than 20,000 can be reached by paging. |
| `brandCatalogItems.update` | `impact.api.brandCatalogItems.update` | `destructive` | Change a product of a catalog, such as its price or stock. ProductBid is what a partner is paid for a sale of it. Partners see it at once in the catalog. |
| `brandCatalogItems.updateMany` | `impact.api.brandCatalogItems.updateMany` | `destructive` | Change up to 500 products of a catalog in one call, each named by its CatalogItemId. ProductBid is what a partner is paid for a sale of it. Partners see it at once in the catalog. |
| `brandCatalogs.get` | `impact.api.brandCatalogs.get` | `read` | Read one product catalog. |
| `brandCatalogs.list` | `impact.api.brandCatalogs.list` | `read` | List the product catalogs of the brand. |
| `brandCatalogs.setPull` | `impact.api.brandCatalogs.setPull` | `destructive` | Have impact.com fetch the catalog from an address again and again, which replaces what is in it each time. pullFrequency is H2, H4 or H8 for hours, D1 for each day, W1 or M1. |
| `brandCatalogs.upload` | `impact.api.brandCatalogs.upload` | `destructive` | Replace a whole product catalog with a file, up to 25 MB here. Products that are not in the file are gone. The file is CSV or XML, or TXT or XML for the Google format, and can be compressed as gzip or zip. |
| `brandClicks.export` | `impact.api.brandClicks.export` | `read` | Export the clicks of one day as a file. It starts a job: take the ID at the end of QueuedUri to jobs.get, and to jobs.download when it is COMPLETED. An account has 10 click exports a day. |
| `brandClicks.get` | `impact.api.brandClicks.get` | `read` | Read what is known about a click, such as time, device and partner. |
| `brandCodeLists.addItem` | `impact.api.brandCodeLists.addItem` | `destructive` | Add an item to a promo code exception list, which pays partners another rate for some codes. Payouts from then on can change. |
| `brandCodeLists.create` | `impact.api.brandCodeLists.create` | `write` | Create an empty list: a promo code exception list, which pays partners another rate for some codes. It has no effect before it has items and a contract uses it. |
| `brandCodeLists.deleteAllItems` | `impact.api.brandCodeLists.deleteAllItems` | `destructive` | Delete every item of a promo code exception list, which pays partners another rate for some codes. Payouts from then on can change. It cannot be undone. |
| `brandCodeLists.deleteItem` | `impact.api.brandCodeLists.deleteItem` | `destructive` | Delete one item of a promo code exception list, which pays partners another rate for some codes. Payouts from then on can change. It cannot be undone. |
| `brandCodeLists.get` | `impact.api.brandCodeLists.get` | `read` | Read a promo code exception list, which pays partners another rate for some codes. |
| `brandCodeLists.getItem` | `impact.api.brandCodeLists.getItem` | `read` | Read one item of a promo code exception list, which pays partners another rate for some codes. |
| `brandCodeLists.listItems` | `impact.api.brandCodeLists.listItems` | `read` | List the items of a promo code exception list, which pays partners another rate for some codes. |
| `brandCodeLists.update` | `impact.api.brandCodeLists.update` | `destructive` | Change the name or the event of a promo code exception list, which pays partners another rate for some codes. Payouts from then on can change. |
| `brandCodeRequests.approve` | `impact.api.brandCodeRequests.approve` | `destructive` | Give a partner the promo code they asked for. Orders with it are then credited to them, as CreditPolicy says. MatchMode LI matches the code as it is. RE reads it as a regular expression, with capital and small letters told apart, and credits every order it matches. |
| `brandCodeRequests.get` | `impact.api.brandCodeRequests.get` | `read` | Read one request for a promo code. |
| `brandCodeRequests.list` | `impact.api.brandCodeRequests.list` | `read` | List the promo codes that partners asked for. |
| `brandCodeRequests.reject` | `impact.api.brandCodeRequests.reject` | `destructive` | Turn down a request of a partner for a promo code. |
| `brandContacts.create` | `impact.api.brandContacts.create` | `write` | Add a contact for one or more partners. Accounts takes the partner IDs, joined by commas. |
| `brandContacts.delete` | `impact.api.brandContacts.delete` | `destructive` | Delete a contact that somebody added. It cannot be undone. |
| `brandContacts.get` | `impact.api.brandContacts.get` | `read` | Read one contact. |
| `brandContacts.list` | `impact.api.brandContacts.list` | `read` | List the contacts at partners of a program. |
| `brandContacts.update` | `impact.api.brandContacts.update` | `write` | Change a contact. Fields you leave out stay. Only Title and the labels can be changed when Editable is false. |
| `brandContracts.accept` | `impact.api.brandContracts.accept` | `destructive` | Accept a partner who applied. The contract is binding from then on, and the partner can have proposed terms of their own. Read brandContracts.get first and show the person the payouts and the four fees ContractStartSlottingFee, FirstActionSlottingFee, MonthlySlottingFee and LaunchSlottingFee. The decision is final. The partner may be emailed. additionalProgramIds accepts them into other programs of the account too, under the public terms of each: a wrong ID there is ignored without a word. |
| `brandContracts.decline` | `impact.api.brandContracts.decline` | `destructive` | Decline a partner who applied. The decision is final. The partner may be emailed, and may see reason. |
| `brandContracts.get` | `impact.api.brandContracts.get` | `read` | Read one contract with its terms and payouts. |
| `brandContracts.list` | `impact.api.brandContracts.list` | `read` | List the contracts of a program. Without Status only the active ones come back. Status PENDING lists the partners who applied. |
| `brandConversions.submit` | `impact.api.brandConversions.submit` | `destructive` | Report a sale, lead or install, so that the partner behind it is paid. Name the event with EventTypeId, EventTypeCode or ActionTrackerId, and the partner with ClickId, OrderPromoCode, CustomerId or another trace. MediaPartnerId credits a partner no matter what the traces say, so only use it on purpose. Amounts are in whole currency units. For a task of a creator, with CreatorCampaignId, Amount is the payout itself and not the order: it cannot be corrected later, only reversed. impact.com works on it in the background: look at ErrorType and ErrorReason in brandSubmissions.get, because Complete alone does not mean that it worked. A reply without QueuedUri was accepted too: look for it in brandSubmissions.list, and do not send it again. |
| `brandCustomFields.create` | `impact.api.brandCustomFields.create` | `write` | Create a custom field for survey questions. A list to choose from needs its options in Enumerations. Neither the type nor the options can be changed later. |
| `brandCustomFields.delete` | `impact.api.brandCustomFields.delete` | `destructive` | Delete a custom field with every answer that was collected through it. Partners can no longer fill in a survey that uses it. It cannot be undone. |
| `brandCustomFields.get` | `impact.api.brandCustomFields.get` | `read` | Read one custom field. |
| `brandCustomFields.list` | `impact.api.brandCustomFields.list` | `read` | List the custom fields that survey questions use. |
| `brandCustomFields.update` | `impact.api.brandCustomFields.update` | `write` | Change the name or the description of a custom field. |
| `brandDeals.create` | `impact.api.brandDeals.create` | `destructive` | Create a deal, such as 20 % off, that partners can promote from StartDate on. Without RestrictedMediaPartners or RestrictedMediaPartnerGroups every partner sees it. Ads and promo codes of a deal start and end with it when SynchAdsPromoCodes is true. DiscountPercent is in percent, amounts are in whole currency units. |
| `brandDeals.delete` | `impact.api.brandDeals.delete` | `destructive` | Delete a deal. Ads and codes that are tied to it can end. It cannot be undone. |
| `brandDeals.get` | `impact.api.brandDeals.get` | `read` | Read one deal. |
| `brandDeals.list` | `impact.api.brandDeals.list` | `read` | List the deals that partners can promote. |
| `brandDeals.update` | `impact.api.brandDeals.update` | `destructive` | Change a deal that partners promote. Fields you leave out stay. DiscountPercent is in percent, amounts are in whole currency units. |
| `brandExceptionLists.addItem` | `impact.api.brandExceptionLists.addItem` | `destructive` | Add an item to an exception list, which pays partners another rate for some categories or SKUs. Payouts from then on can change. Upsert true changes an item that has this value already. |
| `brandExceptionLists.create` | `impact.api.brandExceptionLists.create` | `write` | Create an empty list: an exception list, which pays partners another rate for some categories or SKUs. It has no effect before it has items and a contract uses it. |
| `brandExceptionLists.deleteAllItems` | `impact.api.brandExceptionLists.deleteAllItems` | `destructive` | Delete every item of an exception list, which pays partners another rate for some categories or SKUs. Payouts from then on can change. It cannot be undone. |
| `brandExceptionLists.deleteItem` | `impact.api.brandExceptionLists.deleteItem` | `destructive` | Delete one item of an exception list, which pays partners another rate for some categories or SKUs. Payouts from then on can change. It cannot be undone. |
| `brandExceptionLists.get` | `impact.api.brandExceptionLists.get` | `read` | Read an exception list, which pays partners another rate for some categories or SKUs. |
| `brandExceptionLists.getItem` | `impact.api.brandExceptionLists.getItem` | `read` | Read one item of an exception list, which pays partners another rate for some categories or SKUs. |
| `brandExceptionLists.list` | `impact.api.brandExceptionLists.list` | `read` | List the lists of this kind: an exception list, which pays partners another rate for some categories or SKUs. |
| `brandExceptionLists.listItems` | `impact.api.brandExceptionLists.listItems` | `read` | List the items of an exception list, which pays partners another rate for some categories or SKUs. |
| `brandExceptionLists.replaceItems` | `impact.api.brandExceptionLists.replaceItems` | `destructive` | Replace every item of an exception list, which pays partners another rate for some categories or SKUs, with a CSV or XLSX file. Items that are not in the file are gone, and payouts from then on can change. |
| `brandExceptionLists.update` | `impact.api.brandExceptionLists.update` | `destructive` | Change the name or the event of an exception list, which pays partners another rate for some categories or SKUs. Payouts from then on can change. |
| `brandGeneralLists.addItem` | `impact.api.brandGeneralLists.addItem` | `destructive` | Add an item to a general exception list, which pays partners another rate for some values. Payouts from then on can change. Upsert true changes an item that has this value already. |
| `brandGeneralLists.create` | `impact.api.brandGeneralLists.create` | `write` | Create an empty list: a general exception list, which pays partners another rate for some values. It has no effect before it has items and a contract uses it. |
| `brandGeneralLists.deleteAllItems` | `impact.api.brandGeneralLists.deleteAllItems` | `destructive` | Delete every item of a general exception list, which pays partners another rate for some values. Payouts from then on can change. It cannot be undone. |
| `brandGeneralLists.deleteItem` | `impact.api.brandGeneralLists.deleteItem` | `destructive` | Delete one item of a general exception list, which pays partners another rate for some values. Payouts from then on can change. It cannot be undone. |
| `brandGeneralLists.get` | `impact.api.brandGeneralLists.get` | `read` | Read a general exception list, which pays partners another rate for some values. |
| `brandGeneralLists.getItem` | `impact.api.brandGeneralLists.getItem` | `read` | Read one item of a general exception list, which pays partners another rate for some values. |
| `brandGeneralLists.list` | `impact.api.brandGeneralLists.list` | `read` | List the lists of this kind: a general exception list, which pays partners another rate for some values. |
| `brandGeneralLists.listItems` | `impact.api.brandGeneralLists.listItems` | `read` | List the items of a general exception list, which pays partners another rate for some values. |
| `brandGeneralLists.replaceItems` | `impact.api.brandGeneralLists.replaceItems` | `destructive` | Replace every item of a general exception list, which pays partners another rate for some values, with a CSV or XLSX file. Items that are not in the file are gone, and payouts from then on can change. |
| `brandGeneralLists.update` | `impact.api.brandGeneralLists.update` | `destructive` | Change the name or the event of a general exception list, which pays partners another rate for some values. Payouts from then on can change. |
| `brandGroups.create` | `impact.api.brandGroups.create` | `write` | Create a partner group, with or without members. |
| `brandGroups.delete` | `impact.api.brandGroups.delete` | `destructive` | Delete a partner group. The partners stay, but no longer belong to it. The docs do not say who sees ads and deals that were limited to this group, so look at them first with brandAds.list and brandDeals.list. |
| `brandGroups.get` | `impact.api.brandGroups.get` | `read` | Read one partner group with its members. |
| `brandGroups.list` | `impact.api.brandGroups.list` | `read` | List the partner groups of a program with their members. |
| `brandGroups.update` | `impact.api.brandGroups.update` | `destructive` | Rename a partner group, add partners or take some out. Ads and deals can be limited to a group, so this can change what those partners see. |
| `brandInquiries.get` | `impact.api.brandInquiries.get` | `read` | Read one inquiry of a partner. impact.com leaves the answer to a person in its app. |
| `brandInquiries.list` | `impact.api.brandInquiries.list` | `read` | List the inquiries of partners about missing or wrong actions in a program, newest first. |
| `brandInvoices.download` | `impact.api.brandInvoices.download` | `read` | Download an invoice as a PDF. |
| `brandInvoices.get` | `impact.api.brandInvoices.get` | `read` | Read one invoice of a partner with its lines. |
| `brandInvoices.list` | `impact.api.brandInvoices.list` | `read` | List the invoices of partners to the brand, newest first. |
| `brandNotes.create` | `impact.api.brandNotes.create` | `write` | Write a note about a partner, with a file if you like. MediaId is the ID of the partner. |
| `brandNotes.delete` | `impact.api.brandNotes.delete` | `destructive` | Delete a note. It cannot be undone. |
| `brandNotes.get` | `impact.api.brandNotes.get` | `read` | Read one note about a partner. |
| `brandNotes.list` | `impact.api.brandNotes.list` | `read` | List the notes about the partners of a program. |
| `brandNotes.update` | `impact.api.brandNotes.update` | `write` | Change a note or add a file to it. Fields you leave out stay. |
| `brandPartners.create` | `impact.api.brandPartners.create` | `destructive` | Create an account for a new partner. It joins the program at once under the contract template you name, and impact.com emails the partner. Take TemplateTermsId from impact.com or from a contract of that kind. |
| `brandPartners.get` | `impact.api.brandPartners.get` | `read` | Read one partner with contacts, properties and contract. |
| `brandPartners.list` | `impact.api.brandPartners.list` | `read` | List the partners of the brand, newest first. Filter by program, group, country or state. |
| `brandPartners.updateValues` | `impact.api.brandPartners.updateValues` | `write` | Change the three custom values of a partner. Tracking links can use them. Values you leave out stay. |
| `brandPrograms.get` | `impact.api.brandPrograms.get` | `read` | Read one program with its settings. |
| `brandPrograms.getRoutingRule` | `impact.api.brandPrograms.getRoutingRule` | `read` | Read one rule that blocks or redirects clicks. |
| `brandPrograms.list` | `impact.api.brandPrograms.list` | `read` | List the programs of the brand. Other calls name the ID of a program CampaignId or ProgramId. |
| `brandPrograms.listRoutingRules` | `impact.api.brandPrograms.listRoutingRules` | `read` | List the rules that block or redirect clicks of a program. |
| `brandPrograms.listUnsubscribed` | `impact.api.brandPrograms.listUnsubscribed` | `read` | List the contacts who no longer want messages about a program. |
| `brandPrograms.unsubscribeContact` | `impact.api.brandPrograms.unsubscribeContact` | `destructive` | Stop messages about a program to a contact of a partner. |
| `brandPromoCodes.create` | `impact.api.brandPromoCodes.create` | `destructive` | Assign a promo code to a partner. Orders with this code are then credited to them, as CreditPolicy says. It does not create the code in the shop. Type LI matches the code as it is. RE reads it as a regular expression, with capital and small letters told apart, and credits every order it matches. |
| `brandPromoCodes.expire` | `impact.api.brandPromoCodes.expire` | `destructive` | End a promo code. The partner no longer gets credit for it. It stays in the list. |
| `brandPromoCodes.get` | `impact.api.brandPromoCodes.get` | `read` | Read one promo code. |
| `brandPromoCodes.list` | `impact.api.brandPromoCodes.list` | `read` | List the promo codes and the partner each belongs to. |
| `brandSubmissions.get` | `impact.api.brandSubmissions.get` | `read` | Read what became of a conversion or a correction. The ID is the last part of QueuedUri. Status goes from Queued and In Progress to Complete, which only means that impact.com has looked at it: when it failed, ErrorType and ErrorReason say why. |
| `brandSubmissions.getFile` | `impact.api.brandSubmissions.getFile` | `read` | Read how a file that came in by FTP was processed. |
| `brandSubmissions.list` | `impact.api.brandSubmissions.list` | `read` | List what was sent through the API and whether it worked. The list can be long and slow: brandSubmissions.get is better when you have the ID. |
| `brandSubmissions.listFileErrors` | `impact.api.brandSubmissions.listFileErrors` | `read` | List the rows of a file that failed, and why. |
| `brandSubmissions.listFiles` | `impact.api.brandSubmissions.listFiles` | `read` | List the conversion files that came in by FTP. |
| `brandSurveys.create` | `impact.api.brandSurveys.create` | `destructive` | Create a survey for the partners of a program. It is open to all of them unless RestrictToPartners or RestrictToGroups is set, and from today unless StartDate is set. Each question needs a custom field, from brandCustomFields.create. |
| `brandSurveys.delete` | `impact.api.brandSurveys.delete` | `destructive` | Archive a survey with its questions. Partners no longer see it, and all answers can be lost: the help center of impact.com says that they are deleted. Save them first with brandSurveys.listResponses. It cannot be undone. |
| `brandSurveys.get` | `impact.api.brandSurveys.get` | `read` | Read one survey with its questions. |
| `brandSurveys.list` | `impact.api.brandSurveys.list` | `read` | List the surveys for partners of a program. Deleted ones are left out. |
| `brandSurveys.listResponses` | `impact.api.brandSurveys.listResponses` | `read` | List the newest answer of each person to each question. |
| `brandSurveys.setCover` | `impact.api.brandSurveys.setCover` | `destructive` | Upload the picture at the top of a survey. Partners see it at once. |
| `brandSurveys.update` | `impact.api.brandSurveys.update` | `destructive` | Change a survey that has no answers yet. Fields you leave out stay. A question with an Id is changed, one without is added. |
| `brandTrackingLinks.create` | `impact.api.brandTrackingLinks.create` | `write` | Make a tracking link for a partner of the brand. DeepLink is the page it opens. CustomPath needs Type Vanity. |
| `jobs.download` | `impact.api.jobs.download` | `read` | Download the file of an export job that is COMPLETED, up to 32 MB. Export a shorter time or fewer rows when it is larger. A reply with contentOmitted and no fileId has no file in it: where this runs, files of that size are not kept, so export less. |
| `jobs.get` | `impact.api.jobs.get` | `read` | Read the state of an export job. When it is COMPLETED, take it to jobs.download. |
| `jobs.list` | `impact.api.jobs.list` | `read` | List the export jobs with their state. |
| `jobs.rerun` | `impact.api.jobs.rerun` | `write` | Run an export job again to get newer data. A finished job can run again after 60 minutes, a failed one after 15. |
| `partnerActions.get` | `impact.api.partnerActions.get` | `read` | Read one action the partner drove. |
| `partnerActions.getItem` | `impact.api.partnerActions.getItem` | `read` | Read one line of an action. A SKU with a space or a slash cannot be read here: partnerActions.listItems has all lines. |
| `partnerActions.getUpdate` | `impact.api.partnerActions.getUpdate` | `read` | Read one change of an action. |
| `partnerActions.list` | `impact.api.partnerActions.list` | `read` | List the actions the partner drove, such as sales, with payouts and state. Without StartDate and EndDate only the last 7 days come back. Give both or none, at most 45 days apart and not more than 3 years ago. They look at the day of the last update, not of the sale. |
| `partnerActions.listItems` | `impact.api.partnerActions.listItems` | `read` | List the lines of an action. |
| `partnerActions.listUpdates` | `impact.api.partnerActions.listUpdates` | `read` | List what changed on actions, such as corrections and reversals. Without StartDate and EndDate only the last 7 days come back. Give both or none, at most 45 days apart and not more than 3 years ago. They look at the day of the last update, not of the sale. |
| `partnerCatalogs.get` | `impact.api.partnerCatalogs.get` | `read` | Read one product catalog of a brand. |
| `partnerCatalogs.getItem` | `impact.api.partnerCatalogs.getItem` | `read` | Read one product of a catalog. |
| `partnerCatalogs.list` | `impact.api.partnerCatalogs.list` | `read` | List the product catalogs of brands the partner can use. The FTP addresses are left out, because they hold a login. |
| `partnerCatalogs.listItems` | `impact.api.partnerCatalogs.listItems` | `read` | List the products of a catalog. Query filters them, such as CurrentPrice<20. |
| `partnerCatalogs.searchItems` | `impact.api.partnerCatalogs.searchItems` | `read` | Search the products of all catalogs by keyword. |
| `partnerClicks.export` | `impact.api.partnerClicks.export` | `read` | Export the clicks of one day as a file. It starts a job: take the ID at the end of QueuedUri to jobs.get, and to jobs.download when it is COMPLETED. An account has 10 click exports a day. |
| `partnerClicks.get` | `impact.api.partnerClicks.get` | `read` | Read what is known about a click. |
| `partnerContracts.get` | `impact.api.partnerContracts.get` | `read` | Read one contract with its terms and payouts. |
| `partnerContracts.list` | `impact.api.partnerContracts.list` | `read` | List the contracts of the partner with brands. |
| `partnerConversions.submit` | `impact.api.partnerConversions.submit` | `destructive` | Report a sale from the side of the partner, such as a card-linked offer. The brand pays for it when it is accepted. Amounts are in whole currency units, and negative ones are refused. impact.com works on it in the background and has no call for partners that shows the outcome: look for it in partnerActions.list later, and do not send it again. |
| `partnerDeals.get` | `impact.api.partnerDeals.get` | `read` | Read one deal of a program. |
| `partnerDeals.list` | `impact.api.partnerDeals.list` | `read` | List the deals of a program that the partner can promote. |
| `partnerExceptionLists.get` | `impact.api.partnerExceptionLists.get` | `read` | Read an exception list, which pays the partner another rate for some categories or SKUs. |
| `partnerExceptionLists.getCodeList` | `impact.api.partnerExceptionLists.getCodeList` | `read` | Read a promo code exception list, which pays the partner another rate for some codes. |
| `partnerExceptionLists.listCodeItems` | `impact.api.partnerExceptionLists.listCodeItems` | `read` | List the codes of a promo code exception list. |
| `partnerExceptionLists.listItems` | `impact.api.partnerExceptionLists.listItems` | `read` | List the items of an exception list. |
| `partnerInquiries.get` | `impact.api.partnerInquiries.get` | `read` | Read one inquiry with the answer of the brand. impact.com leaves sending a new one to a person in its app. |
| `partnerInquiries.list` | `impact.api.partnerInquiries.list` | `read` | List the inquiries the partner sent to brands, newest first. |
| `partnerInvoices.download` | `impact.api.partnerInvoices.download` | `read` | Download an invoice as a PDF. |
| `partnerInvoices.get` | `impact.api.partnerInvoices.get` | `read` | Read one invoice of the partner with its lines. |
| `partnerInvoices.list` | `impact.api.partnerInvoices.list` | `read` | List the invoices of the partner, newest first. |
| `partnerMarketplace.search` | `impact.api.partnerMarketplace.search` | `read` | Search products of all brands in the marketplace, with their offers and commissions. Terms takes words or the address of a product page. |
| `partnerPayouts.getRequiredFields` | `impact.api.partnerPayouts.getRequiredFields` | `read` | List what impact.com needs to pay the partner in a country and by a method. |
| `partnerPayouts.getSettings` | `impact.api.partnerPayouts.getSettings` | `read` | Read how and when the partner is paid. Bank account and tax numbers show their last 4 characters only. |
| `partnerPayouts.setSchedule` | `impact.api.partnerPayouts.setSchedule` | `destructive` | Change when the partner is paid: at a balance of 20 to 10,000 US dollars (BALANCE_THRESHOLD with PaymentThreshold), or on day 1 or 15 of the month (FIXED_DAY with PaymentDay). Where the money goes can only be changed in impact.com. |
| `partnerPrograms.get` | `impact.api.partnerPrograms.get` | `read` | Read one program the partner has joined. |
| `partnerPrograms.getLogo` | `impact.api.partnerPrograms.getLogo` | `read` | Download the logo of a program. |
| `partnerPrograms.getStore` | `impact.api.partnerPrograms.getStore` | `read` | Read one shop with its product groups. |
| `partnerPrograms.list` | `impact.api.partnerPrograms.list` | `read` | List the programs the partner has joined. |
| `partnerPrograms.listStoreItems` | `impact.api.partnerPrograms.listStoreItems` | `read` | List the products in a group of a shop. |
| `partnerPrograms.listStores` | `impact.api.partnerPrograms.listStores` | `read` | List the shops of brands the partner can promote. |
| `partnerPromoCodes.get` | `impact.api.partnerPromoCodes.get` | `read` | Read one promo code of the partner. |
| `partnerPromoCodes.list` | `impact.api.partnerPromoCodes.list` | `read` | List the promo codes that belong to the partner. |
| `partnerPromotions.get` | `impact.api.partnerPromotions.get` | `read` | Read one promotion. The ID is the value of PromotionIds in partnerPromotions.list. |
| `partnerPromotions.list` | `impact.api.partnerPromotions.list` | `read` | List the promotions that brands run now. |
| `partnerTasks.get` | `impact.api.partnerTasks.get` | `read` | Read one task from a brand. |
| `partnerTasks.list` | `impact.api.partnerTasks.list` | `read` | List the tasks that brands gave the partner, such as a post to write. |
| `partnerTaxDocuments.get` | `impact.api.partnerTaxDocuments.get` | `read` | Read the state of one tax form. |
| `partnerTaxDocuments.getLatest` | `impact.api.partnerTaxDocuments.getLatest` | `read` | Read the state of the newest tax form of the partner. |
| `partnerTaxDocuments.list` | `impact.api.partnerTaxDocuments.list` | `read` | List the tax forms of the partner with their state. |
| `partnerTrackingLinks.create` | `impact.api.partnerTrackingLinks.create` | `write` | Make a tracking link for a program the partner has joined. DeepLink is the page it opens. CustomPath needs Type Vanity, and an account can have 5,000 of those. |
| `reports.describe` | `impact.api.reports.describe` | `read` | List the filters a report takes and the columns it has. Read this before reports.run or reports.export. |
| `reports.export` | `impact.api.reports.export` | `read` | Export a report as a file. It starts a job: take the ID at the end of QueuedUri to jobs.get, and to jobs.download when it is COMPLETED. The same request again gives the same job. An account has 100 report exports a day. |
| `reports.list` | `impact.api.reports.list` | `read` | List the reports of the account. Only the ones with ApiAccessible true can be run or exported. |
| `reports.run` | `impact.api.reports.run` | `read` | Run a small report and read its rows at once. A page always has up to 20,000 rows, so use reports.export for anything large. Numbers come back as text. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/impact

## License

Apache-2.0
