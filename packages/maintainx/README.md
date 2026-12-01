# @corsair-dev/maintainx

MaintainX REST API integration for Corsair. Operations, request fields, response envelopes, nullable values, and supported media types follow the official MaintainX OpenAPI document.

## Install

```bash
pnpm add @corsair-dev/maintainx
```

## Authentication and organizations

Create a REST API key in MaintainX Settings > Organization Settings > Integrations > API Keys. Calls use `Authorization: Bearer <key>` against `https://api.getmaintainx.com/v1`, except `versions.list` and `workPermits.sign`, which send no API key. API access is available on Premium and Enterprise plans.

Single-organization keys need no organization header. `withTenant('acme')` selects the Corsair tenant, not the MaintainX organization. For multi-organization keys, pass `organizationId` as a top-level endpoint argument; it sets the `x-organization-id` header, for example `tenant.maintainx.api.locations.list({ organizationId: 123, query: {} })`. List operations whose OpenAPI contract declares organization selection also accept comma-separated `organizationIds`, sent as `x-organization-ids`. The headers are mutually exclusive. API keys do not use OAuth.

## Endpoint inputs and responses

Endpoint inputs use `path`, `query`, and `body` objects only when the OpenAPI contract defines them. Optional multi-organization headers are exposed as top-level `organizationId` and `organizationIds` fields. Request objects are strict: undocumented keys are rejected before network I/O.

List responses retain MaintainX’s documented resource envelope, including `nextCursor` and `nextPageUrl` where present. Pass the returned `nextCursor` in the same list operation’s `query.cursor` to continue. The plugin does not flatten or auto-follow pages. A documented 204 response resolves as `undefined`.

File upload operations accept Corsair file inputs (URL or base64) under `body.file`. The plugin sends raw bytes and restricts `contentType` to the operation’s OpenAPI media types. A 25 MiB cap is Corsair file-transfer safety policy, not a MaintainX-published file limit.

## Rate limits and errors

MaintainX documents `X-Rate-Limit-Limit`, `X-Rate-Limit-Remaining`, and `X-Rate-Limit-Reset` (seconds until the window resets). The client captures `Retry-After` when present and falls back to the reset duration, retaining the limit/remaining metadata. The 429 handler waits for that duration plus a one-second safety buffer before retrying. Documented defaults include 100 requests per 60 seconds per user, 500 per 60 seconds per organization, and endpoint-specific meter-reading limits.

## Supported REST operations

Inventory source: [MaintainX v1 OpenAPI](https://api.getmaintainx.com/v1/openapi.json). 196 REST operations are implemented, including subscription-management operations.

| Corsair operation | Method | Path | MaintainX summary | Official contract |
|---|---|---|---|---|
| `assets.create` | POST | `/assets` | Create new asset | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.list` | GET | `/assets` | List assets | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.getByExternalId` | GET | `/assets/external/{externalId}` | Get asset by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.upsertByExternalId` | PATCH | `/assets/external/{externalId}` | Create or update asset by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.deleteByExternalId` | DELETE | `/assets/external/{externalId}` | Delete asset by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.get` | GET | `/assets/{id}` | Get asset | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.update` | PATCH | `/assets/{id}` | Update asset | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.delete` | DELETE | `/assets/{id}` | Delete asset | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.updateAttachment` | PUT | `/assets/{id}/attachments/{filename}` | Update asset attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.removeAttachment` | DELETE | `/assets/{id}/attachments/{filename}` | Remove asset attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.updateThumbnail` | PUT | `/assets/{id}/thumbnail/{filename}` | Update asset's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assets.createStatus` | POST | `/assets/{assetId}/status` | Create a new asset status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetStatuses.list` | GET | `/assetstatuses` | List asset statuses | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetStatuses.update` | PATCH | `/assetstatuses/{id}` | Update asset status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCriticalities.list` | GET | `/assetcriticalities` | List asset criticalities | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCriticalities.get` | GET | `/assetcriticalities/{id}` | Get asset criticality | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCustomStatuses.createAssetCustomStatusType` | POST | `/assetcustomstatuses` | Create new asset custom status type | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCustomStatuses.list` | GET | `/assetcustomstatuses` | List asset custom statuses | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCustomStatuses.get` | GET | `/assetcustomstatuses/{id}` | Get asset custom status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCustomStatuses.update` | PATCH | `/assetcustomstatuses/{id}` | Update asset custom status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `assetCustomStatuses.delete` | DELETE | `/assetcustomstatuses/{id}` | Delete asset custom status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `categories.create` | POST | `/categories` | Create new category | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `categories.list` | GET | `/categories` | List categories | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `categories.get` | GET | `/categories/{id}` | Get category | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `categories.update` | PATCH | `/categories/{id}` | Update category | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `categories.delete` | DELETE | `/categories/{id}` | Delete category | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `conversations.list` | GET | `/conversations` | List conversations | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `conversations.listMembers` | GET | `/conversations/{id}/members` | List conversation members | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `conversations.createMessageInConversation` | POST | `/conversations/{id}/messages` | Create new message in a conversation | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `versions.list` | GET | `/versions` | Get list of available API versions | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.create` | POST | `/locations` | Create new location | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.list` | GET | `/locations` | List locations | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.getByExternalId` | GET | `/locations/external/{externalId}` | Get location by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.upsertByExternalId` | PATCH | `/locations/external/{externalId}` | Create or update location by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.deleteByExternalId` | DELETE | `/locations/external/{externalId}` | Delete location by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.get` | GET | `/locations/{id}` | Get location | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.update` | PATCH | `/locations/{id}` | Update location | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.delete` | DELETE | `/locations/{id}` | Delete location | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.updateAttachment` | PUT | `/locations/{id}/attachments/{filename}` | Update location attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.removeAttachment` | DELETE | `/locations/{id}/attachments/{filename}` | Remove location attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `locations.updateThumbnail` | PUT | `/locations/{id}/thumbnail/{filename}` | Update location's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `maintenancePlans.create` | POST | `/maintenanceplans` | Create a maintenance plan | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `maintenancePlans.list` | GET | `/maintenanceplans` | List maintenance plans | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `maintenancePlans.createWorkOrderBlueprint` | POST | `/maintenanceplans/workorderblueprints` | Create a maintenance plan work order blueprint | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `maintenancePlans.get` | GET | `/maintenanceplans/{id}` | Get maintenance plan | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `maintenancePlans.update` | PATCH | `/maintenanceplans/{id}` | Update a maintenance plan | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `maintenancePlans.delete` | DELETE | `/maintenanceplans/{id}` | Delete maintenance plan | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterReadings.batchCreateMeterReadings` | POST | `/meterreadings` | Batch create new meter readings | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterReadings.get` | GET | `/meterreadings/{id}` | Get meter reading | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meters.create` | POST | `/meters` | Create new meter | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meters.list` | GET | `/meters` | List meters | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meters.get` | GET | `/meters/{id}` | Get meter | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meters.update` | PATCH | `/meters/{id}` | Update meter | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meters.delete` | DELETE | `/meters/{id}` | Delete meter | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.create` | POST | `/metertriggers` | Create meter trigger | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.list` | GET | `/metertriggers` | List meter triggers | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.get` | GET | `/metertriggers/{id}` | Get meter trigger | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.update` | PATCH | `/metertriggers/{id}` | Update meter trigger | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.delete` | DELETE | `/metertriggers/{id}` | Delete meterTrigger | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.updateWorkOrderTemplatesThumbnail` | PUT | `/metertriggers/{id}/thumbnail/{filename}` | Update meter trigger's work order template's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.updateWorkOrderTemplate` | PATCH | `/metertriggers/{id}/workordertemplates` | Update Meter Trigger's Work Order Template | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.updateWorkOrderTemplateAttachment` | PUT | `/metertriggers/{id}/workordertemplates/attachments/{filename}` | Update meter trigger's work order template attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `meterTriggers.removeWorkOrderTemplateAttachment` | DELETE | `/metertriggers/{id}/workordertemplates/attachments/{filename}` | Remove meter trigger's work order template attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `manufacturers.list` | GET | `/manufacturers` | List manufacturers | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `manufacturers.create` | POST | `/manufacturers` | Create new manufacturer | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `manufacturers.get` | GET | `/manufacturers/{id}` | Get manufacturer | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `manufacturers.listModels` | GET | `/models` | List models | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `manufacturers.createModel` | POST | `/models` | Create new model | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `manufacturers.getModel` | GET | `/models/{id}` | Get model | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `organizations.list` | GET | `/organizations` | List organizations | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.create` | POST | `/parts` | Create new part | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.list` | GET | `/parts` | List parts | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.getByExternalId` | GET | `/parts/external/{externalId}` | Get part by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.upsertByExternalId` | PATCH | `/parts/external/{externalId}` | Create or update part by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.deleteByExternalId` | DELETE | `/parts/external/{externalId}` | Delete part by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.get` | GET | `/parts/{id}` | Get part | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.update` | PATCH | `/parts/{id}` | Update part | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.delete` | DELETE | `/parts/{id}` | Delete part | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.updateAttachment` | PUT | `/parts/{id}/attachments/{filename}` | Update part attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.removeAttachment` | DELETE | `/parts/{id}/attachments/{filename}` | Remove part attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `parts.updateThumbnail` | PUT | `/parts/{id}/thumbnail/{filename}` | Update part's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `partTransferRequests.create` | POST | `/parttransferrequests` | Create a part transfer request | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `partTransferRequests.list` | GET | `/parttransferrequests` | List part transfer requests | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `partTransferRequests.get` | GET | `/parttransferrequests/{id}` | Get part transfer request | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `partTransferRequests.update` | PATCH | `/parttransferrequests/{id}` | Update part transfer request | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.create` | POST | `/purchaseorders` | Create new purchase order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.list` | GET | `/purchaseorders` | List purchase orders | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.get` | GET | `/purchaseorders/{id}` | Get purchase order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.update` | PATCH | `/purchaseorders/{id}` | Update purchase order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.delete` | DELETE | `/purchaseorders/{id}` | Delete purchaseOrder | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.updateAttachment` | PUT | `/purchaseorders/{id}/attachments/{filename}` | Update purchase order attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.removeAttachment` | DELETE | `/purchaseorders/{id}/attachments/{filename}` | Remove purchase order attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.createCommentOnPurchaseOrder` | POST | `/purchaseorders/{id}/comments` | Create new comment on a purchase order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.listComments` | GET | `/purchaseorders/{id}/comments` | List purchase order comments | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.sendAsEmail` | POST | `/purchaseorders/{id}/emails` | Send Purchase Order as an email | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.fulfillFulfillment` | PATCH | `/purchaseorders/{id}/fulfillment` | Fulfill purchase order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.updateStatus` | PATCH | `/purchaseorders/{id}/status` | Update purchase order status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `purchaseOrders.updateThumbnail` | PUT | `/purchaseorders/{id}/thumbnail/{filename}` | Update purchase order's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplates.create` | POST | `/proceduretemplates` | Create procedure template | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplates.list` | GET | `/proceduretemplates` | List procedure templates | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplates.get` | GET | `/proceduretemplates/{id}` | Get procedure template | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplates.update` | PATCH | `/proceduretemplates/{id}` | Update Procedure Template | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplates.delete` | DELETE | `/proceduretemplates/{id}` | Delete procedure Template | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplateRows.update` | PATCH | `/proceduretemplaterows/{id}` | Update Procedure Template Row | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplateRows.delete` | DELETE | `/proceduretemplaterows/{id}` | Delete procedure Template Row | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplateRows.removeAttachment` | DELETE | `/proceduretemplaterows/{id}/attachments` | Remove procedure template row attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `procedureTemplateRows.updateAttachment` | PUT | `/proceduretemplaterows/{id}/attachments/{filename}` | Update procedure template row attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `subscriptionsWebhooks.createSubscription` | POST | `/subscriptions` | Create new subscription | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `subscriptionsWebhooks.getSubscription` | GET | `/subscriptions/{id}` | Get subscription | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `subscriptionsWebhooks.updateSubscription` | PATCH | `/subscriptions/{id}` | Update subscription | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `subscriptionsWebhooks.removeSubscription` | DELETE | `/subscriptions/{id}` | Remove subscription | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `subscriptionsWebhooks.getSecretInformation` | GET | `/subscriptions/{id}/secret` | Get secret information | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.create` | POST | `/teams` | Create new team | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.list` | GET | `/teams` | List teams | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.get` | GET | `/teams/{id}` | Get team | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.update` | PATCH | `/teams/{id}` | Update team | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.delete` | DELETE | `/teams/{id}` | Delete team | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.addUserToTeam` | POST | `/teams/{id}/members` | Add user to team | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.listMembers` | GET | `/teams/{id}/members` | List team members | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.updateMember` | PATCH | `/teams/{teamId}/members/{userId}` | Update team member | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `teams.removeUserFromTeam` | DELETE | `/teams/{teamId}/members/{userId}` | Remove user from team | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.create` | POST | `/users` | Create new user | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.list` | GET | `/users` | List users | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.get` | GET | `/users/{id}` | Get user | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.update` | PATCH | `/users/{id}` | Update user | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.delete` | DELETE | `/users/{id}` | Remove user from organization | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.createDirectMessageToUser` | POST | `/users/{id}/messages` | Create new direct message to a user | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.create` | POST | `/vendors` | Create new vendor | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.list` | GET | `/vendors` | List vendors | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.get` | GET | `/vendors/{id}` | Get vendor | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.update` | PATCH | `/vendors/{id}` | Update vendor | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.delete` | DELETE | `/vendors/{id}` | Delete vendor | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.updateAttachment` | PUT | `/vendors/{id}/attachments/{filename}` | Update vendor attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.removeAttachment` | DELETE | `/vendors/{id}/attachments/{filename}` | Remove vendor attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.createContact` | POST | `/vendors/{id}/contacts` | Create new contact | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.listContacts` | GET | `/vendors/{id}/contacts` | List contacts | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.getContact` | GET | `/vendors/{id}/contacts/{contactId}` | Get contact | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.updateContact` | PATCH | `/vendors/{id}/contacts/{contactId}` | Update contact | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.deleteContact` | DELETE | `/vendors/{id}/contacts/{contactId}` | Delete contact | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `vendors.updateThumbnail` | PUT | `/vendors/{id}/thumbnail/{filename}` | Update vendor's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.create` | POST | `/workorders` | Create new work order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.list` | GET | `/workorders` | List work orders | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.getByExternalId` | GET | `/workorders/external/{externalId}` | Get work order by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.upsertByExternalId` | PATCH | `/workorders/external/{externalId}` | Create or update work order by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.deleteByExternalId` | DELETE | `/workorders/external/{externalId}` | Delete work order by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.get` | GET | `/workorders/{id}` | Get work order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.update` | PATCH | `/workorders/{id}` | Update work order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.delete` | DELETE | `/workorders/{id}` | Delete workOrder | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.updateAttachment` | PUT | `/workorders/{id}/attachments/{filename}` | Update work order attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.removeAttachment` | DELETE | `/workorders/{id}/attachments/{filename}` | Remove work order attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.createCommentOnWorkOrder` | POST | `/workorders/{id}/comments` | Create new comment on a work order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.listComments` | GET | `/workorders/{id}/comments` | List work order comments | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.createCostOnWorkOrder` | POST | `/workorders/{id}/costs` | Create new cost on a work order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.getCostsInformation` | GET | `/workorders/{id}/costs` | Get costs information | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.sendAsEmail` | POST | `/workorders/{id}/emails` | Send work order as an email | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.updatePartStatus` | PATCH | `/workorders/{id}/partStatus` | Update work order part status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.detachProcedureFromWorkOrder` | DELETE | `/workorders/{id}/procedure` | Detach procedure from work order | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.deleteProcedureFieldAttachment` | DELETE | `/workorders/{id}/procedure/fields/{index}/attachment` | Delete procedure field attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.updateProcedureFieldAttachment` | PUT | `/workorders/{id}/procedure/fields/{index}/attachment/{filename}` | Update procedure field attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.updateStatus` | PATCH | `/workorders/{id}/status` | Update work order status | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.listSubWorkOrders` | GET | `/workorders/{id}/subworkorders` | List sub work orders | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workOrders.updateThumbnail` | PUT | `/workorders/{id}/thumbnail/{filename}` | Update work order's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workPermits.sign` | POST | `/workPermits/{id}/sign` | Sign a work permit | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.create` | POST | `/workrequests` | Create work request | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.list` | GET | `/workrequests` | List work requests | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.getByExternalId` | GET | `/workrequests/external/{externalId}` | Get work request by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.upsertByExternalId` | PATCH | `/workrequests/external/{externalId}` | Create or update work request by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.deleteByExternalId` | DELETE | `/workrequests/external/{externalId}` | Delete work request by external ID | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.get` | GET | `/workrequests/{id}` | Get work request | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.delete` | DELETE | `/workrequests/{id}` | Delete workRequest | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.update` | PATCH | `/workrequests/{id}` | Update work request | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.updateAttachment` | PUT | `/workrequests/{id}/attachments/{filename}` | Update work request attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.removeAttachment` | DELETE | `/workrequests/{id}/attachments/{filename}` | Remove work request attachment | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequests.updateThumbnail` | PUT | `/workrequests/{id}/thumbnail/{filename}` | Update work request's thumbnail | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `users.setWorkShifts` | POST | `/work-shifts` | Set user work shifts | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customFields.create` | POST | `/customfields/{entity}` | Create custom field | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customFields.get` | GET | `/customfields/{entity}` | List custom fields | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customFields.updateEditCustomField` | PATCH | `/customfields/{entity}/{id}` | Edit custom field | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customFields.delete` | DELETE | `/customfields/{entity}/{id}` | Delete custom field | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rootCauseAnalysisReports.list` | GET | `/rootcauseanalysisreports` | List root cause analysis reports | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rootCauseAnalysisReports.get` | GET | `/rootcauseanalysisreports/{id}` | Get root cause analysis report | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rotationSchedules.list` | GET | `/rotationschedules` | List rotation schedules | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rotationSchedules.create` | POST | `/rotationschedules` | Create rotation schedule | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rotationSchedules.get` | GET | `/rotationschedules/{id}` | Get rotation schedule | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rotationSchedules.delete` | DELETE | `/rotationschedules/{id}` | Delete rotation schedule | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rotationSchedules.update` | PATCH | `/rotationschedules/{id}` | Update rotation schedule | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `rotationSchedules.listAssignedUsers` | GET | `/rotationschedules/{id}/assignedusers` | List rotation schedule assigned users | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequestPortals.create` | POST | `/workrequestportals` | Create new work request portal | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequestPortals.list` | GET | `/workrequestportals` | List work request portals | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequestPortals.get` | GET | `/workrequestportals/{id}` | Get work request portal | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequestPortals.update` | PATCH | `/workrequestportals/{id}` | Update work request portal | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `workRequestPortals.delete` | DELETE | `/workrequestportals/{id}` | Delete work request portal | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customers.list` | GET | `/customers` | List customers | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customers.create` | POST | `/customers` | Create customer | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customers.get` | GET | `/customers/{id}` | Get customer | [OpenAPI](https://api.getmaintainx.com/v1/docs) |
| `customers.update` | PATCH | `/customers/{id}` | Update customer | [OpenAPI](https://api.getmaintainx.com/v1/docs) |

## Exclusions and documentation gaps

Inbound webhook callback handling is excluded. The REST subscription-management operations are included, but this plugin does not verify or process webhook deliveries.

The OpenAPI document omits primitive parameter schemas for the following path placeholders. Their required names come from the route template; they are represented as strings without inferring provider-side type constraints:

- `GET /conversations/{id}/members`
- `GET /purchaseorders/{id}/comments`
- `GET /workorders/{id}/comments`
- `GET /workorders/{id}/subworkorders`

## Official references

- [Getting started](https://help.getmaintainx.com/build/getting-started)
- [Authentication](https://help.getmaintainx.com/build/authentication)
- [Rate limiting](https://help.getmaintainx.com/build/rate-limiting)
- [External identifiers](https://help.getmaintainx.com/build/external-ids)
- [Polling for changes](https://help.getmaintainx.com/build/polling-for-changes)
- [REST API v1 OpenAPI document](https://api.getmaintainx.com/v1/openapi.json)

## License

Apache-2.0
