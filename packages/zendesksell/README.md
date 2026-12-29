# @corsair-dev/zendesksell

Work with leads, contacts, deals and related records in the Zendesk Sell CRM.

## Install

```bash
pnpm add @corsair-dev/zendesksell
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `zendesksell.api.account.get` | `read` | Retrieve account details in the connected Sell account. |
| `associatedContacts.create` | `zendesksell.api.associatedContacts.create` | `write` | Creates a deal’s associated contact and its role. If the specified deal or contact does not exist, the request will return an error. |
| `associatedContacts.delete` | `zendesksell.api.associatedContacts.delete` | `destructive` | Remove a deal’s associated contact. If a deal with the supplied unique identifier does not exist, it returns an error. This operation cannot be undone. |
| `associatedContacts.list` | `zendesksell.api.associatedContacts.list` | `read` | Returns all deal associated contacts. |
| `callOutcomes.list` | `zendesksell.api.callOutcomes.list` | `read` | Returns all call outcomes available to the user, according to the parameters provided. Call outcomes are always sorted by id in ascending order. |
| `calls.create` | `zendesksell.api.calls.create` | `write` | Create a Call in the connected Sell account. |
| `calls.delete` | `zendesksell.api.calls.delete` | `destructive` | Delete an existing call. If the specified call does not exist, this query returns an error. This operation cannot be undone. |
| `calls.downloadRecording` | `zendesksell.api.calls.downloadRecording` | `read` | Download the audio for a recorded call using its numeric Sell call ID. |
| `calls.get` | `zendesksell.api.calls.get` | `read` | Returns a single call available to the user, according to the unique call ID provided. If the specified call does not exist, this query returns an error. |
| `calls.list` | `zendesksell.api.calls.list` | `read` | Returns all calls available to the user, according to the parameters provided. Calls are always sorted by made_at in descending order. |
| `calls.update` | `zendesksell.api.calls.update` | `write` | Updates an existing call. For calls created using Sell Voice, you can only update the following properties: - summary - outcome_id - duration - phone_number - incoming - missed - made_at - external_id. |
| `collaborations.create` | `zendesksell.api.collaborations.create` | `destructive` | Create a new collaboration and associate it with one of the resources listed below: - Leads - Contacts - SalesAccounts - Deals. |
| `collaborations.delete` | `zendesksell.api.collaborations.delete` | `destructive` | Delete an existing collaboration. If the collaboration ID does not exist, this request will return an error. This operation cannot be undone. |
| `collaborations.get` | `zendesksell.api.collaborations.get` | `read` | Returns a single collaboration available to the user, according to the unique collaboration ID provided. If the collaboration ID does not exist, this request will return an error. |
| `collaborations.list` | `zendesksell.api.collaborations.list` | `read` | Returns all collaborations available to the user, according to the parameters provided. |
| `contacts.create` | `zendesksell.api.contacts.create` | `write` | Create a new contact. A contact may represent a single individual or an organization. |
| `contacts.delete` | `zendesksell.api.contacts.delete` | `destructive` | Delete an existing contact. If the specified contact does not exist, the request will return an error. This operation cannot be undone. |
| `contacts.get` | `zendesksell.api.contacts.get` | `read` | Returns a single contact available to the user, according to the unique contact ID provided. If the specified contact does not exist, the request will return an error. |
| `contacts.list` | `zendesksell.api.contacts.list` | `read` | Returns all contacts available to the user according to the parameters provided. |
| `contacts.update` | `zendesksell.api.contacts.update` | `destructive` | Updates contact information. If the specified contact does not exist, the request will return an error. Notice When updating contact tags, you need to provide all tags. Any missing tag will be removed from a contact's tags. Providing tags replaces the entire tag set. |
| `contacts.upsert` | `zendesksell.api.contacts.upsert` | `destructive` | Create a new contact or update an existing, based on a value of a filter or a set of filters. At least a single filter - query parameter - is required. If no parameters are present, the request will return an error. Behaviour: 1. If multiple contacts match a set of filters, the request will return an error - 409. 2. If a single contact matches, then the existing contact is updated 3. If none matches the query, a new contact is created Notice Use Upsert API, instead of Create or Update, to avoid creating unwanted, duplicated records. Also very useful if you want Sell to carry external system ids - stored as custom fields. |
| `customFields.list` | `zendesksell.api.customFields.list` | `read` | Returns all custom fields associated with the specified resource type. |
| `deals.create` | `zendesksell.api.deals.create` | `write` | Create a deal in the connected Sell account. |
| `deals.delete` | `zendesksell.api.deals.delete` | `destructive` | Delete an existing deal and remove all of the associated contacts from the deal in a single call. If the specified deal does not exist, the request will return an error. This operation cannot be undone. |
| `deals.get` | `zendesksell.api.deals.get` | `read` | Returns a single deal available to the user, according to the unique deal ID provided. If the specified deal does not exist, the request will return an error. |
| `deals.list` | `zendesksell.api.deals.list` | `read` | Returns all deals available to the user according to the parameters provided. |
| `deals.update` | `zendesksell.api.deals.update` | `destructive` | Updates deal information. If the specified deal does not exist, the request will return an error. Note: In order to modify tags used on a record, you need to supply the entire set. tags are replaced every time they are used in a request. Providing tags replaces the entire tag set. |
| `deals.upsert` | `zendesksell.api.deals.upsert` | `destructive` | Create a new deal or update an existing, based on a value of a filter or a set of filters. At least a single filter - query parameter - is required. If no parameters are present, the request will return an error. Behaviour: 1. If multiple deals match a set of filters, the request will return an error - 409. 2. If a single deal matches, then the existing deal is updated 3. If none matches the query, a new deal is created Notice Use Upsert API, instead of Create or Update, to avoid creating unwanted, duplicated records. Also very useful if you want Sell to carry external system ids - stored as custom fields. |
| `dealSources.create` | `zendesksell.api.dealSources.create` | `write` | Creates a new source. Source's name must be unique. |
| `dealSources.delete` | `zendesksell.api.dealSources.delete` | `destructive` | Delete an existing source. If the specified source does not exist, the request will return an error. This operation cannot be undone. |
| `dealSources.get` | `zendesksell.api.dealSources.get` | `read` | Returns a single source available to the user by the provided id. If a source with the supplied unique identifier does not exist it returns an error. |
| `dealSources.list` | `zendesksell.api.dealSources.list` | `read` | Returns all deal sources available to the user according to the parameters provided. |
| `dealSources.update` | `zendesksell.api.dealSources.update` | `write` | Updates source information. If the specified source does not exist, the request will return an error. If you want to update a source, you must make sure source's name is unique. |
| `dealUnqualifiedReasons.create` | `zendesksell.api.dealUnqualifiedReasons.create` | `write` | Create a new deal unqualified reason. Unqualified reason's name must be unique. |
| `dealUnqualifiedReasons.delete` | `zendesksell.api.dealUnqualifiedReasons.delete` | `destructive` | Delete an existing unqualified reason. If the reason with supplied unique identifier does not exist it returns an error. This operation cannot be undone. |
| `dealUnqualifiedReasons.get` | `zendesksell.api.dealUnqualifiedReasons.get` | `read` | Returns a single unqualified reason available to the user by the provided id. If a unqualified reason with the supplied unique identifier does not exist, it returns an error. |
| `dealUnqualifiedReasons.list` | `zendesksell.api.dealUnqualifiedReasons.list` | `read` | Returns all deal unqualified reasons available to the user according to the parameters provided. |
| `dealUnqualifiedReasons.update` | `zendesksell.api.dealUnqualifiedReasons.update` | `write` | Updates a unqualified reason information. If the specified unqualified reason does not exist, the request will return an error. If you want to update unqualified reason you must make sure name of the reason is unique. |
| `documents.download` | `zendesksell.api.documents.download` | `read` | Get a fresh document link from Sell and return the file content as bytes. The signed link stays inside the plugin. |
| `documents.get` | `zendesksell.api.documents.get` | `read` | Returns a single document available to the user, according to the unique document ID provided. If the docuemnt ID does not exist, this request will return an error. To download file content, use the link provided in request response: bash. |
| `documents.list` | `zendesksell.api.documents.list` | `read` | Returns all docuements attached to the specific resource, according to the parameters provided. |
| `leadConversions.create` | `zendesksell.api.leadConversions.create` | `destructive` | Converts a lead to an individual and/or an organization and/or a deal and returns created lead conversion record. After successful conversion all activities associated with the converted lead are attached to newly created contacts and/or deal asynchronously with minimal delay. The lead conversion is about converting a lead into a contact and - optionally - creating a deal for the created contacts. Lead can be converted to an individual or an organization or both. Possible scenarios: 1. If a lead has specified last_name, an individual is created as a result of the conversion. 2. If a lead has specified organization_name, an organization is created as a result of the conversion. 3. If both last_name and organization_name fields are specified, lead will be converted to an individual and an organization. |
| `leadConversions.list` | `zendesksell.api.leadConversions.list` | `read` | Returns all lead conversions available to the user according to the provided parameters. Records are sorted in descending order by lead conversion ID. They can be paginated by page or cursor param. The usage of the page param is limited up to number _50_. In order to fetch further records you should use cursor param. A link with specified cursor is provided in the response under meta section as next_page. The link is always present if only there are subsequent records available. It is possible to retrieve specific conversion by ID of the converted lead or by IDs of the created objects by providing one of the parameters: lead_id, individual_id, organization_id or deal_id. |
| `leads.create` | `zendesksell.api.leads.create` | `write` | Creates a new lead. A lead may represent a single individual or an organization. |
| `leads.delete` | `zendesksell.api.leads.delete` | `destructive` | Delete an existing lead. If the specified lead does not exist, this query returns an error. This operation cannot be undone. |
| `leads.get` | `zendesksell.api.leads.get` | `read` | Returns a single lead available to the user, according to the unique lead ID provided. If the specified lead does not exist, this query returns an error. |
| `leads.list` | `zendesksell.api.leads.list` | `read` | Parameters in the connected Sell account. |
| `leads.update` | `zendesksell.api.leads.update` | `destructive` | Updates lead information. If the specified lead does not exist, this query returns an error. In order to modify tags, you need to supply the entire set of tags. tags are replaced every time they are used in a request. Providing tags replaces the entire tag set. |
| `leads.upsert` | `zendesksell.api.leads.upsert` | `destructive` | Create a new lead or update an existing, based on a value of a filter or a set of filters. At least a single filter - query parameter - is required. If no parameters are present, the request will return an error. Behaviour: 1. If multiple leads match a set of filters, the request will return an error - 409. 2. If a single lead matches, then the existing lead is updated 3. If none matches the query, a new lead is created Notice Use Upsert API, instead of Create or Update, to avoid creating unwanted, duplicated records. Also very useful if you want Sell to carry external system ids - stored as custom fields. |
| `leadSources.create` | `zendesksell.api.leadSources.create` | `write` | Creates a new source. Source's name must be unique. |
| `leadSources.delete` | `zendesksell.api.leadSources.delete` | `destructive` | Delete an existing source. If the specified source does not exist, the request will return an error. This operation cannot be undone. |
| `leadSources.get` | `zendesksell.api.leadSources.get` | `read` | Returns a single source available to the user by the provided id. If a source with the supplied unique identifier does not exist it returns an error. |
| `leadSources.list` | `zendesksell.api.leadSources.list` | `read` | Returns all lead sources available to the user according to the parameters provided. |
| `leadSources.update` | `zendesksell.api.leadSources.update` | `write` | Updates source information. If the specified source does not exist, the request will return an error. If you want to update a source, you must make sure source's name is unique. |
| `leadUnqualifiedReasons.list` | `zendesksell.api.leadUnqualifiedReasons.list` | `read` | Returns all lead unqualified reasons available to the user according to the parameters provided. |
| `lineItems.create` | `zendesksell.api.lineItems.create` | `destructive` | Adds a new line item to an existing order. Line items correspond to products in the catalog, so first you must create products. Because products allow defining different prices in different currencies, when creating a line item, the parameter currency is required. If request does not specify value nor variation, we'll assume variation is 0 (no markup), and set value to the price of the product. Price is picked based on the provided currency. If either value or variation is provided, the other value is computed based on the price from the product. You can also specify both, in which case we do no calculations. In all cases, we do check that the value is obtained from the price by applying the markup equal to variation. We also check that variation is within max_discount and max_markup, if these are set for the product. |
| `lineItems.delete` | `zendesksell.api.lineItems.delete` | `destructive` | Remove an order's line item. This operation cannot be undone. |
| `lineItems.get` | `zendesksell.api.lineItems.get` | `read` | Returns a single line item of an order, according to the unique line item ID provided. |
| `lineItems.list` | `zendesksell.api.lineItems.list` | `read` | Returns all line items associated to order. |
| `lineItems.update` | `zendesksell.api.lineItems.update` | `destructive` | Updates a line item associated with the order. |
| `lossReasons.create` | `zendesksell.api.lossReasons.create` | `write` | Create a new loss reason. Loss reason's name must be unique. |
| `lossReasons.delete` | `zendesksell.api.lossReasons.delete` | `destructive` | Delete an existing loss reason. If the reason with supplied unique identifier does not exist it returns an error. This operation cannot be undone. |
| `lossReasons.get` | `zendesksell.api.lossReasons.get` | `read` | Returns a single loss reason available to the user by the provided id. If a loss reason with the supplied unique identifier does not exist, it returns an error. |
| `lossReasons.list` | `zendesksell.api.lossReasons.list` | `read` | Returns all deal loss reasons available to the user according to the parameters provided. |
| `lossReasons.update` | `zendesksell.api.lossReasons.update` | `write` | Updates a loss reason information. If the specified loss reason does not exist, the request will return an error. If you want to update loss reason you must make sure name of the reason is unique. |
| `notes.create` | `zendesksell.api.notes.create` | `write` | Create a new note and associate it with one of the resources listed below: - Leads - Contacts - Deals. |
| `notes.delete` | `zendesksell.api.notes.delete` | `destructive` | Delete an existing note. If the note ID does not exist, this request will return an error. This operation cannot be undone. |
| `notes.get` | `zendesksell.api.notes.get` | `read` | Returns a single note available to the user, according to the unique note ID provided. If the note ID does not exist, this request will return an error. |
| `notes.list` | `zendesksell.api.notes.list` | `read` | Returns all notes available to the user, according to the parameters provided. |
| `notes.update` | `zendesksell.api.notes.update` | `destructive` | Updates note information. If the note ID does not exist, this request will return an error. Providing tags replaces the entire tag set. |
| `orders.create` | `zendesksell.api.orders.create` | `destructive` | Create an order in the connected Sell account. |
| `orders.delete` | `zendesksell.api.orders.delete` | `destructive` | Delete an existing order and remove all of the associated line items in a single call. If the specified order does not exist, the request will return an error. This operation cannot be undone. |
| `orders.get` | `zendesksell.api.orders.get` | `read` | Returns a single order available to the user, according to the unique order ID provided. If the specified order does not exist, the request will return an error. |
| `orders.list` | `zendesksell.api.orders.list` | `read` | Returns all orders available to the user according to the parameters provided. |
| `orders.update` | `zendesksell.api.orders.update` | `destructive` | Updates order information. If the specified order does not exist, the request will return an error. |
| `pipelines.list` | `zendesksell.api.pipelines.list` | `read` | Returns all pipelines available to the user, according to the parameters provided. |
| `products.create` | `zendesksell.api.products.create` | `write` | Create a new product. Products can be created only by an account administrator. |
| `products.delete` | `zendesksell.api.products.delete` | `destructive` | Delete an existing product from the catalog. Existing orders and line items are not affected. If the specified product does not exist, the request will return an error. This operation cannot be undone. Products can be removed only by an account administrator. |
| `products.get` | `zendesksell.api.products.get` | `read` | Returns a single product, according to the unique product ID provided. If the specified product does not exist, the request will return an error. |
| `products.list` | `zendesksell.api.products.list` | `read` | Returns all products from the catalog according to the parameters provided. |
| `products.update` | `zendesksell.api.products.update` | `destructive` | Parameters in the connected Sell account. |
| `sequenceEnrollments.create` | `zendesksell.api.sequenceEnrollments.create` | `destructive` | Create a sequence enrollment in the connected Sell account. |
| `sequenceEnrollments.finishForResource` | `zendesksell.api.sequenceEnrollments.finishForResource` | `destructive` | Finishes ongoing sequence enrollments for a given resource (e.g. lead). Behaviour based on sequence_ids param: - sequence_ids is specified -> only these sequences will be finished for given resource. - sequence_ids is empty or null or not specified -> all sequences will be finished for given resource. |
| `sequenceEnrollments.get` | `zendesksell.api.sequenceEnrollments.get` | `read` | Returns a single enrollment available to the user, according to the unique enrollment identifier provided. If the specified enrollment does not exist, the request will return an error. |
| `sequenceEnrollments.list` | `zendesksell.api.sequenceEnrollments.list` | `read` | Returns all sequence enrollments available to the user according to the parameters provided. |
| `sequenceEnrollments.update` | `zendesksell.api.sequenceEnrollments.update` | `destructive` | Updates enrollment information. You can only change the state of enrollment. When enrollment is active you can choose to finish the enrollment by setting state to finished When enrollment is blocked you can choose to resume the enrollment by setting state to active. |
| `sequences.list` | `zendesksell.api.sequences.list` | `read` | Returns all sequences available to the user according to the parameters provided. |
| `stages.list` | `zendesksell.api.stages.list` | `read` | Returns all stages available to the user, according to the parameters provided. |
| `tags.create` | `zendesksell.api.tags.create` | `write` | Creates a new tag. Notice the tag's name must be unique within the scope of the resource_type. |
| `tags.delete` | `zendesksell.api.tags.delete` | `destructive` | Deletes an existing tag. If the specified tag is assigned to any resource, we will remove this tag from all such resources. If the specified tag does not exist, this query will return an error. This operation cannot be undone. |
| `tags.get` | `zendesksell.api.tags.get` | `read` | Returns a single tag available to the user according to the unique ID provided. If the specified tag does not exist, this query will return an error. |
| `tags.list` | `zendesksell.api.tags.list` | `read` | Returns all tags available to the user, according to the parameters provided. |
| `tags.update` | `zendesksell.api.tags.update` | `write` | Updates a tag's information. If the specified tag does not exist, this query will return an error. Notice if you want to update a tag, you must make sure the tag's name is unique within the scope of the specified resource. |
| `tasks.create` | `zendesksell.api.tasks.create` | `destructive` | Creates a new task. You can create either a floating task or create a related task and associate it with one of the resource types below: - Leads - Contacts - Deals The remind_at date must be set earlier than the due_date attribute. Note that while you can specify different timezones in datetime fields during task creation, this functionality is not supported in the Search API. The Search API does not permit the use of different timezones in tasks. |
| `tasks.delete` | `zendesksell.api.tasks.delete` | `destructive` | Delete an existing task. If the specified task does not exist, this query will return an error. This operation cannot be undone. |
| `tasks.get` | `zendesksell.api.tasks.get` | `read` | Returns a single task available to the user according to the unique task ID provided. If the specified task does not exist, this query will return an error. |
| `tasks.list` | `zendesksell.api.tasks.list` | `read` | Returns all tasks available to the user, according to the parameters provided. If you ask for tasks without any parameter provided Sell API will return you both floating and related tasks. Although you can narrow the search set to either of them via query parameters. |
| `tasks.update` | `zendesksell.api.tasks.update` | `destructive` | Updates task information. If the specified task does not exist, this query will return an error. |
| `textMessages.get` | `zendesksell.api.textMessages.get` | `read` | Returns a single text message available to the user, according to the unique text message ID provided. If the specified text message does not exist, this query returns an error. |
| `textMessages.list` | `zendesksell.api.textMessages.list` | `read` | Returns Text Messages, according to the parameters provided. |
| `users.get` | `zendesksell.api.users.get` | `read` | Returns a single user according to the unique user ID provided. If the specified user does not exist, this query returns an error. |
| `users.getCurrent` | `zendesksell.api.users.getCurrent` | `read` | Returns a single authenticating user, according to the authentication credentials provided. |
| `users.list` | `zendesksell.api.users.list` | `read` | Returns all users, according to the parameters provided. |
| `visitOutcomes.list` | `zendesksell.api.visitOutcomes.list` | `read` | Returns all visits outcomes available to the user, according to the parameters provided. |
| `visits.list` | `zendesksell.api.visits.list` | `read` | Returns all visits available to the user, according to the parameters provided. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zendesksell

## License

Apache-2.0
