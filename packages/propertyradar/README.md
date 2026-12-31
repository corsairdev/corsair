# @corsair-dev/propertyradar

Search property records in PropertyRadar: owners, loans, transfers, foreclosures, liens and comparable sales in the United States, with lists, automations, phone numbers and emails.

## Install

```bash
pnpm add @corsair-dev/propertyradar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.listMembers` | `propertyradar.api.account.listMembers` | `read` | List the people of the account, with those who were invited. |
| `account.listStatusLevels` | `propertyradar.api.account.listStatusLevels` | `read` | List what the 9 status levels are called in this account. |
| `automations.get` | `propertyradar.api.automations.get` | `read` | Get the automation of a list. |
| `automations.replace` | `propertyradar.api.automations.replace` | `destructive` | Replace the automation of a list. It can email people, buy phone numbers and emails for every match, and send mail, all charged without refund. Send everything you want to keep: automations.get shows it, except DirectMailOrderID and RemoveFromLists, which it leaves out. |
| `documents.get` | `propertyradar.api.documents.get` | `read` | Get one recorded document, such as a deed, loan or notice. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `fields.listCriteria` | `propertyradar.api.fields.listCriteria` | `read` | List everything properties can be searched by. |
| `fields.listPersonFields` | `propertyradar.api.fields.listPersonFields` | `read` | List the fields the record of an owner can have. |
| `fields.listPropertyFields` | `propertyradar.api.fields.listPropertyFields` | `read` | List the fields a property record can have. |
| `lists.addProperties` | `propertyradar.api.lists.addProperties` | `destructive` | Add every property that fits the criteria to a static list. To add some, give the RadarID criterion. An automation of the list runs for each: it can email people, buy phone numbers and send mail. |
| `lists.create` | `propertyradar.api.lists.create` | `write` | Create a list. A dynamic list fills itself from Criteria, a static list gets properties with lists.addProperties, and an import list with lists.importItems. It is not monitored: lists.setMonitoring turns that on. |
| `lists.delete` | `propertyradar.api.lists.delete` | `destructive` | Delete a list. |
| `lists.get` | `propertyradar.api.lists.get` | `read` | Get one list with its type and counts. |
| `lists.importItems` | `propertyradar.api.lists.importItems` | `destructive` | Match people or addresses with properties and put them in an import list. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `lists.list` | `propertyradar.api.lists.list` | `read` | List the lists of properties. |
| `lists.listImportedItems` | `propertyradar.api.lists.listImportedItems` | `read` | List what was imported to a list and what it matched. |
| `lists.listProperties` | `propertyradar.api.lists.listProperties` | `read` | List the RadarIDs in a list, or those with notes, a status or a recent call. |
| `lists.removeImportMatch` | `propertyradar.api.lists.removeImportMatch` | `destructive` | Remove an imported item and undo what it changed, such as the main contact it set. |
| `lists.removeProperty` | `propertyradar.api.lists.removeProperty` | `destructive` | Remove a property from a list. |
| `lists.setImportOptions` | `propertyradar.api.lists.setImportOptions` | `destructive` | Change how an import list matches people. add_as_primary_contact and set_as_primary_contact change who is the main contact of a property. |
| `lists.setMonitoring` | `propertyradar.api.lists.setMonitoring` | `destructive` | Turn the monitoring of a list on or off. While it is on, the automations of the list run: those can email people, buy phone numbers and send mail. |
| `lists.update` | `propertyradar.api.lists.update` | `write` | Rename a list or change its place. Its criteria stay as they are. |
| `lists.updateImportMatch` | `propertyradar.api.lists.updateImportMatch` | `destructive` | Choose the property or person that an imported item belongs to. |
| `persons.buyEmails` | `propertyradar.api.persons.buyEmails` | `destructive` | Buy the email addresses of a person. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. The list price is 8 cents for each contact. |
| `persons.buyPhones` | `propertyradar.api.persons.buyPhones` | `destructive` | Buy the phone numbers of a person. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. A number can be on a do-not-call list: check Status before anyone calls. The list price is 8 cents for each contact. |
| `persons.listBankruptcies` | `propertyradar.api.persons.listBankruptcies` | `read` | List the bankruptcies of a person. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `persons.listDivorces` | `propertyradar.api.persons.listDivorces` | `read` | List the divorces of a person. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `persons.listLiens` | `propertyradar.api.persons.listLiens` | `read` | List the liens on a person. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `persons.listProbates` | `propertyradar.api.persons.listProbates` | `read` | List the probate cases of a person. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `persons.listRelatives` | `propertyradar.api.persons.listRelatives` | `destructive` | List the relatives of a person, or buy them. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. The list price is 20 cents for each relative, and there is no Limit, so one call buys all of them. PropertyRadar allows contacting them only to reach the owner of the property or a lawful successor. |
| `properties.findIds` | `propertyradar.api.properties.findIds` | `read` | Search properties and get only their RadarIDs, free of charge. |
| `properties.get` | `propertyradar.api.properties.get` | `read` | Get the record of one property. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. That answer has a few basic fields too. Listing data is left out of the answer, also of the free one. |
| `properties.getParcels` | `propertyradar.api.properties.getParcels` | `read` | Get the shape of the land of a property. It can have several parts. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `properties.listComparableSales` | `propertyradar.api.properties.listComparableSales` | `read` | List recent sales of comparable properties. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `properties.listEvictions` | `propertyradar.api.properties.listEvictions` | `read` | List the evictions at a property. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `properties.listOwners` | `propertyradar.api.properties.listOwners` | `read` | List the owners of a property, with their PersonKey. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `properties.listTransactions` | `propertyradar.api.properties.listTransactions` | `read` | List the sales, loans and notices recorded for a property. With Purchase 1 it is charged and cannot be refunded. With Purchase 0 it only tells the cost. |
| `properties.previewSearch` | `propertyradar.api.properties.previewSearch` | `read` | Get the number of properties a search finds and what the records would cost. Nothing is charged. PropertyRadar allows this only to check the cost before buying. totalCost is for at most Limit records, 500 when left out; totalResultCount is the whole search. |
| `properties.search` | `propertyradar.api.properties.search` | `destructive` | Search properties and buy their records. Every record returned is charged and cannot be refunded, so set Limit. Check the cost with properties.previewSearch first. |
| `suggestions.findAddress` | `propertyradar.api.suggestions.findAddress` | `read` | Find addresses that begin with some text. Each comes with the criteria that find the property. |
| `suggestions.findCity` | `propertyradar.api.suggestions.findCity` | `read` | Find cities by name, with the criteria for a search. |
| `suggestions.findCounty` | `propertyradar.api.suggestions.findCounty` | `read` | Find counties by name, with the FIPS criterion for a search. |
| `suggestions.findSubdivision` | `propertyradar.api.suggestions.findSubdivision` | `read` | Find subdivisions by name, with the criteria for a search. |
| `webhooks.create` | `propertyradar.api.webhooks.create` | `destructive` | Create a webhook. It gets data once the automation of a list names it in ExportToWebhookIDs. |
| `webhooks.delete` | `propertyradar.api.webhooks.delete` | `destructive` | Delete a webhook. Automations no longer send to it. |
| `webhooks.list` | `propertyradar.api.webhooks.list` | `read` | List webhooks. Of each address only the server is shown, and secrets are left out. |

## Auth

In PropertyRadar, open Account Settings and copy your API key at the bottom, under Integrations. API access is part of the paid plans.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/propertyradar

## License

Apache-2.0
