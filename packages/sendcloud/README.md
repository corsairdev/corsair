# @corsair-dev/sendcloud

Create Sendcloud shipments and labels, track parcels, arrange pickups, handle returns and open support tickets.

## Install

```bash
pnpm add @corsair-dev/sendcloud
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.carrierTransitTimes` | `sendcloud.api.analytics.carrierTransitTimes` | `read` | Retrieve carrier transit times |
| `analytics.shippingOptionTransitTimes` | `sendcloud.api.analytics.shippingOptionTransitTimes` | `read` | Retrieve shipping option transit times |
| `brands.allBrands` | `sendcloud.api.brands.allBrands` | `read` | Retrieve a list of brands |
| `brands.brandById` | `sendcloud.api.brands.brandById` | `read` | Retrieve a brand |
| `carriersDp.dpCarrierFinalizeOrder` | `sendcloud.api.carriersDp.dpCarrierFinalizeOrder` | `destructive` | Finalize a Deutsche Post order |
| `compat.compatShippingOptions` | `sendcloud.api.compat.compatShippingOptions` | `write` | Retrieve a list of shipping options |
| `contracts.allContracts` | `sendcloud.api.contracts.allContracts` | `read` | Retrieve a list of contracts |
| `contracts.allContractsSchemas` | `sendcloud.api.contracts.allContractsSchemas` | `read` | Retrieve a list of contract schemas |
| `contracts.contract` | `sendcloud.api.contracts.contract` | `destructive` | Update a contract |
| `contracts.contractDelete` | `sendcloud.api.contracts.contractDelete` | `destructive` | Delete a contract |
| `contracts.createContract` | `sendcloud.api.contracts.createContract` | `destructive` | Create a contract for a carrier |
| `contracts.specificContract` | `sendcloud.api.contracts.specificContract` | `read` | Retrieve a contract |
| `cutOffTimes.createACutOffTime` | `sendcloud.api.cutOffTimes.createACutOffTime` | `write` | Create a cut-off time |
| `cutOffTimes.retrieveACutOffTime` | `sendcloud.api.cutOffTimes.retrieveACutOffTime` | `read` | Retrieve a cut-off time |
| `cutOffTimes.retrieveAListOfCutOffTimes` | `sendcloud.api.cutOffTimes.retrieveAListOfCutOffTimes` | `read` | Retrieve a list of cut-off times |
| `cutOffTimes.updateACutOffTime` | `sendcloud.api.cutOffTimes.updateACutOffTime` | `write` | Update a cut-off time |
| `dutiesAndTaxes.createADutiesAndTaxesCalculation` | `sendcloud.api.dutiesAndTaxes.createADutiesAndTaxesCalculation` | `read` | Create a duties and taxes calculation |
| `dynamicCheckout.deliveryOptions` | `sendcloud.api.dynamicCheckout.deliveryOptions` | `read` | Generate a list of delivery options |
| `events.events` | `sendcloud.api.events.events` | `read` | Retrieve a list of events |
| `exchangeRates.exchangeRates` | `sendcloud.api.exchangeRates.exchangeRates` | `read` | Retrieve exchange rates |
| `integrations.createIntegrationLogs` | `sendcloud.api.integrations.createIntegrationLogs` | `destructive` | Create integration exception logs |
| `integrations.deleteIntegration` | `sendcloud.api.integrations.deleteIntegration` | `destructive` | Delete an integration |
| `integrations.listIntegrations` | `sendcloud.api.integrations.listIntegrations` | `read` | Retrieve a list of integrations |
| `integrations.retrieveIntegration` | `sendcloud.api.integrations.retrieveIntegration` | `read` | Retrieve an integration |
| `integrations.retrieveIntegrationLogs` | `sendcloud.api.integrations.retrieveIntegrationLogs` | `read` | Retrieve exception logs for a specific integration |
| `integrations.retrieveIntegrationsLogs` | `sendcloud.api.integrations.retrieveIntegrationsLogs` | `read` | Retrieve all integration exception logs |
| `integrations.shopOrderStatuses` | `sendcloud.api.integrations.shopOrderStatuses` | `read` | Retrieve shop order statuses for an integration |
| `integrations.shopOrderStatusesMapping` | `sendcloud.api.integrations.shopOrderStatusesMapping` | `read` | Retrieve custom status mapping for an integration |
| `integrations.updateIntegration` | `sendcloud.api.integrations.updateIntegration` | `destructive` | Update certain parts of an integration |
| `invoiceItems.invoiceItem` | `sendcloud.api.invoiceItems.invoiceItem` | `read` | Retrieve an invoice item |
| `invoiceItems.invoiceItems` | `sendcloud.api.invoiceItems.invoiceItems` | `read` | Retrieve a list of invoice items |
| `invoices.invoice` | `sendcloud.api.invoices.invoice` | `read` | Retrieve an invoice |
| `invoices.invoices` | `sendcloud.api.invoices.invoices` | `read` | Retrieve a list of invoices |
| `orders.createOrders` | `sendcloud.api.orders.createOrders` | `destructive` | Create/Update orders in batch |
| `orders.deleteOrder` | `sendcloud.api.orders.deleteOrder` | `destructive` | Delete an order |
| `orders.listOrders` | `sendcloud.api.orders.listOrders` | `read` | Retrieve a list of orders |
| `orders.partialUpdateOrder` | `sendcloud.api.orders.partialUpdateOrder` | `destructive` | Update an order |
| `orders.retrieveOrder` | `sendcloud.api.orders.retrieveOrder` | `read` | Retrieve an order |
| `organization.get` | `sendcloud.api.organization.get` | `read` | Retrieve organization information |
| `parcelStatuses.allParcelStatuses` | `sendcloud.api.parcelStatuses.allParcelStatuses` | `read` | Retrieve a list of parcel statuses |
| `parcelTracking.getParcelByTrackingNumber` | `sendcloud.api.parcelTracking.getParcelByTrackingNumber` | `read` | Retrieve tracking information for a parcel |
| `parcelTracking.registerParcelForTracking` | `sendcloud.api.parcelTracking.registerParcelForTracking` | `destructive` | Create an external parcel for tracking |
| `pickups.allPickups` | `sendcloud.api.pickups.allPickups` | `read` | Retrieve a list of pickups |
| `pickups.cancelPickup` | `sendcloud.api.pickups.cancelPickup` | `destructive` | Cancel a pickup |
| `pickups.pickup` | `sendcloud.api.pickups.pickup` | `read` | Retrieve a pickup |
| `pickups.pickupPost` | `sendcloud.api.pickups.pickupPost` | `destructive` | Create a pickup |
| `reporting.createParcelsReport` | `sendcloud.api.reporting.createParcelsReport` | `destructive` | Create a parcels report |
| `reporting.retrieveParcelsReport` | `sendcloud.api.reporting.retrieveParcelsReport` | `read` | Retrieve a parcels report |
| `returns.returnsCancel` | `sendcloud.api.returns.returnsCancel` | `destructive` | Request cancellation of a return |
| `returns.returnsCreateNewReturn` | `sendcloud.api.returns.returnsCreateNewReturn` | `destructive` | Create a return |
| `returns.returnsCreateNewReturnSynchronously` | `sendcloud.api.returns.returnsCreateNewReturnSynchronously` | `destructive` | Create a return synchronously |
| `returns.returnsGetDetails` | `sendcloud.api.returns.returnsGetDetails` | `read` | Retrieve a return |
| `returns.returnsGetReturns` | `sendcloud.api.returns.returnsGetReturns` | `read` | Retrieve a list of returns |
| `returns.returnsValidate` | `sendcloud.api.returns.returnsValidate` | `read` | Validate a return |
| `savedContacts.savedContact` | `sendcloud.api.savedContacts.savedContact` | `write` | Create a saved contact |
| `savedContacts.savedContactDelete` | `sendcloud.api.savedContacts.savedContactDelete` | `destructive` | Delete a saved contact |
| `savedContacts.savedContactGet` | `sendcloud.api.savedContacts.savedContactGet` | `read` | Retrieve a saved contact |
| `savedContacts.savedContactPatch` | `sendcloud.api.savedContacts.savedContactPatch` | `write` | Update a saved contact |
| `savedContacts.savedContacts` | `sendcloud.api.savedContacts.savedContacts` | `read` | Retrieve a list of saved contacts |
| `senderAddresses.allSenderAddresses` | `sendcloud.api.senderAddresses.allSenderAddresses` | `read` | Retrieve a list of sender addresses |
| `senderAddresses.senderAddressById` | `sendcloud.api.senderAddresses.senderAddressById` | `read` | Retrieve a sender address |
| `servicePoints.checkAvailability` | `sendcloud.api.servicePoints.checkAvailability` | `read` | Check availability of a service point |
| `servicePoints.listServicePoints` | `sendcloud.api.servicePoints.listServicePoints` | `read` | Retrieve a list of service points |
| `servicePoints.servicePoint` | `sendcloud.api.servicePoints.servicePoint` | `read` | Retrieve a service point |
| `shipAnOrder.createLabelsAsync` | `sendcloud.api.shipAnOrder.createLabelsAsync` | `destructive` | Request a label for one or more orders asynchronously |
| `shipAnOrder.createLabelsSync` | `sendcloud.api.shipAnOrder.createLabelsSync` | `destructive` | Request a label for a single order synchronously |
| `shipments.allShipments` | `sendcloud.api.shipments.allShipments` | `read` | Retrieve shipments |
| `shipments.announceShipment` | `sendcloud.api.shipments.announceShipment` | `destructive` | Create and announce a shipment synchronously |
| `shipments.announceShipmentWithRules` | `sendcloud.api.shipments.announceShipmentWithRules` | `destructive` | Create a shipment with rules and/or defaults and announce it synchronously |
| `shipments.cancelShipment` | `sendcloud.api.shipments.cancelShipment` | `destructive` | Cancel a shipment |
| `shipments.createShipment` | `sendcloud.api.shipments.createShipment` | `destructive` | Create and announce a shipment asynchronously |
| `shipments.createShipmentWithRules` | `sendcloud.api.shipments.createShipmentWithRules` | `destructive` | Create a shipment with rules and/or defaults and announce it asynchronously |
| `shipments.returnPortalUrl` | `sendcloud.api.shipments.returnPortalUrl` | `read` | Retrieve a return portal URL |
| `shipments.shipmentById` | `sendcloud.api.shipments.shipmentById` | `read` | Retrieve a shipment |
| `shipments.validateAddress` | `sendcloud.api.shipments.validateAddress` | `read` | Validate an address |
| `shippingDefaults.retrieveYourShippingDefaults` | `sendcloud.api.shippingDefaults.retrieveYourShippingDefaults` | `read` | Retrieve your shipping defaults |
| `shippingDefaults.updateYourShippingDefaults` | `sendcloud.api.shippingDefaults.updateYourShippingDefaults` | `write` | Update your shipping defaults |
| `shippingOptions.shippingOptions` | `sendcloud.api.shippingOptions.shippingOptions` | `read` | Return a list of available shipping options |
| `shippingRules.action` | `sendcloud.api.shippingRules.action` | `read` | Retrieve an action |
| `shippingRules.condition` | `sendcloud.api.shippingRules.condition` | `read` | Retrieve a condition property |
| `shippingRules.createAShippingRule` | `sendcloud.api.shippingRules.createAShippingRule` | `destructive` | Create a shipping rule |
| `shippingRules.retrieveAListOfAvailableActions` | `sendcloud.api.shippingRules.retrieveAListOfAvailableActions` | `read` | Retrieve a list of available actions |
| `shippingRules.retrieveAListOfAvailableConditions` | `sendcloud.api.shippingRules.retrieveAListOfAvailableConditions` | `read` | Retrieve a list of available conditions |
| `shippingRules.retrieveAListOfAvailableOperators` | `sendcloud.api.shippingRules.retrieveAListOfAvailableOperators` | `read` | Retrieve a list of available operators |
| `shippingRules.retrieveAListOfShippingRules` | `sendcloud.api.shippingRules.retrieveAListOfShippingRules` | `read` | Retrieve a list of shipping rules |
| `shippingRules.rule` | `sendcloud.api.shippingRules.rule` | `read` | Retrieve a shipping rule |
| `shippingRules.ruleDelete` | `sendcloud.api.shippingRules.ruleDelete` | `destructive` | Delete a shipping rule |
| `shippingRules.updateAShippingRule` | `sendcloud.api.shippingRules.updateAShippingRule` | `destructive` | Update a shipping rule |
| `support.carrierSupportContacts` | `sendcloud.api.support.carrierSupportContacts` | `destructive` | Create carrier support contact |
| `support.carrierSupportContactsDelete` | `sendcloud.api.support.carrierSupportContactsDelete` | `destructive` | Delete a carrier support contact |
| `support.carrierSupportContactsGet` | `sendcloud.api.support.carrierSupportContactsGet` | `read` | Retrieve carrier support contacts |
| `support.carrierSupportContactsPatch` | `sendcloud.api.support.carrierSupportContactsPatch` | `destructive` | Update a carrier support contact |
| `support.documentsGenerateClaimLetter` | `sendcloud.api.support.documentsGenerateClaimLetter` | `destructive` | Create a claim letter |
| `support.documentsGenerateInvoice` | `sendcloud.api.support.documentsGenerateInvoice` | `destructive` | Create a sales invoice |
| `support.requestedData` | `sendcloud.api.support.requestedData` | `read` | Retrieve requested data for open tickets |
| `support.tickets` | `sendcloud.api.support.tickets` | `read` | Retrieve support tickets |
| `support.ticketsAddressChange` | `sendcloud.api.support.ticketsAddressChange` | `destructive` | Create a ticket for an address change |
| `support.ticketsDamage` | `sendcloud.api.support.ticketsDamage` | `destructive` | Create a ticket for a damaged parcel |
| `support.ticketsDelay` | `sendcloud.api.support.ticketsDelay` | `destructive` | Create a ticket for a delayed parcel |
| `support.ticketsDeliveredButNotReceived` | `sendcloud.api.support.ticketsDeliveredButNotReceived` | `destructive` | Create a ticket for a delivered but not received parcel |
| `support.ticketsId` | `sendcloud.api.support.ticketsId` | `read` | Retrieve a support ticket |
| `support.ticketsLateDelivery` | `sendcloud.api.support.ticketsLateDelivery` | `destructive` | Create a ticket for a late delivery |
| `support.ticketsLost` | `sendcloud.api.support.ticketsLost` | `destructive` | Create a ticket for a lost parcel |
| `support.ticketsOther` | `sendcloud.api.support.ticketsOther` | `destructive` | Create a ticket for another issue |
| `support.ticketsUnjustReturn` | `sendcloud.api.support.ticketsUnjustReturn` | `destructive` | Create a ticket for an unjustly returned parcel |
| `user.userAuthMetadata` | `sendcloud.api.user.userAuthMetadata` | `read` | Retrieve metadata associated with the authentication method |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sendcloud

## License

Apache-2.0
