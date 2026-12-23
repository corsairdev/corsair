# @corsair-dev/walmart

Manage US Walmart Marketplace listings, inventory, orders, pricing, fulfillment, shipping, advertising, payments and reporting.

## Install

```bash
pnpm add @corsair-dev/walmart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `advertising.checkEligibility` | `walmart.api.advertising.checkEligibility` | `read` | Check whether an item from your catalog meets the required conditions for Search Engine Marketing ads. |
| `advertising.createCampaign` | `walmart.api.advertising.createCampaign` | `destructive` | Create a new campaign by providing the required details in the request. |
| `advertising.deleteCampaign` | `walmart.api.advertising.deleteCampaign` | `destructive` | Permanently remove an existing campaign from the system. |
| `advertising.getBillingHistory` | `walmart.api.advertising.getBillingHistory` | `read` | Fetch your billing history. |
| `advertising.getCampaign` | `walmart.api.advertising.getCampaign` | `read` | Retrieve detailed information about a specific campaign. |
| `advertising.getCampaignPerformance` | `walmart.api.advertising.getCampaignPerformance` | `read` | Fetch comprehensive performance metrics for all campaigns, allowing you to analyze key performance indicators based on specified filtering and sorting criteria. |
| `advertising.getItemPerformance` | `walmart.api.advertising.getItemPerformance` | `read` | Fetch comprehensive performance metrics for all the items in a specific campaign, allowing you to analyze key performance indicators based on specified filtering and sorting criteria. |
| `advertising.listIssueTypes` | `walmart.api.advertising.listIssueTypes` | `read` | Returns the complete, authoritative metadata for all SEM eligibility issue types (~61 issue types, ~5KB). |
| `advertising.listRecommendedItems` | `walmart.api.advertising.listRecommendedItems` | `read` | Fetch a list of top recommended items from your catalog. |
| `advertising.searchCampaignRecommendations` | `walmart.api.advertising.searchCampaignRecommendations` | `read` | Search for campaign-level recommendations to improve SEM campaign performance. |
| `advertising.searchItemIssues` | `walmart.api.advertising.searchItemIssues` | `read` | Search for item-level diagnostic issues that block or limit items from being used in Search Engine Marketing (SEM). |
| `advertising.stopCampaign` | `walmart.api.advertising.stopCampaign` | `write` | Stop an active campaign. |
| `advertising.updateCampaign` | `walmart.api.advertising.updateCampaign` | `destructive` | Modify an existing campaign's details and manage its associated items. |
| `assortment.countByCategory` | `walmart.api.assortment.countByCategory` | `read` | You can get the list of brands or categories associated with the items recommendations that are recommended for you. |
| `assortment.getTrends` | `walmart.api.assortment.getTrends` | `read` | You can fetch the monthly and weekly trends for both demand and price, for the assortment recommendations that are recommended for you. |
| `assortment.listRecommendations` | `walmart.api.assortment.listRecommendations` | `read` | You can fetch the list of recommendations that are recommended for you. |
| `assortment.listVariants` | `walmart.api.assortment.listVariants` | `read` | You can fetch variant items corresponding to a recommended primary variant item. |
| `assortment.rejectRecommendations` | `walmart.api.assortment.rejectRecommendations` | `destructive` | You can reject a list of recommendations that are recommended for you. |
| `auth.getTokenDetails` | `walmart.api.auth.getTokenDetails` | `read` | Returns OAuth token metadata and scopes granted by the seller to your application. |
| `claims.addInformation` | `walmart.api.claims.addInformation` | `destructive` | Adds documents or notes to an existing claim when Walmart requests more details. |
| `claims.downloadDocuments` | `walmart.api.claims.downloadDocuments` | `read` | Returns a ZIP file containing one or more uploaded claim documents. |
| `claims.get` | `walmart.api.claims.get` | `read` | Retrieves detailed information for a single claim. |
| `claims.getHistory` | `walmart.api.claims.getHistory` | `read` | Returns a chronological log of status changes, notes, and uploaded documents. |
| `claims.list` | `walmart.api.claims.list` | `read` | Returns a paginated list of claims, with optional filters. |
| `claims.submit` | `walmart.api.claims.submit` | `destructive` | Creates a shipment-protection claim. |
| `disputes.getStatus` | `walmart.api.disputes.getStatus` | `read` | Retrieve the duplicate dispute status for up to 100 items. |
| `disputes.submit` | `walmart.api.disputes.submit` | `destructive` | Submit duplicate-listing disputes for up to 100 items. |
| `feeds.downloadFitmentErrors` | `walmart.api.feeds.downloadFitmentErrors` | `read` | Download a fitment feed’s processing error report as a file. |
| `feeds.get` | `walmart.api.feeds.get` | `read` | Check a bulk feed’s status and optionally retrieve submission results for its items. |
| `feeds.list` | `walmart.api.feeds.list` | `read` | List bulk feed submissions with status and time filters. |
| `feeds.submit` | `walmart.api.feeds.submit` | `destructive` | Submit a catalog, price or inventory feed file. The selected feed type determines which records the queued job changes. |
| `insights.countQualityIssues` | `walmart.api.insights.countQualityIssues` | `read` | Get a list of all item categories that have items with listing quality issues or brands for a seller. |
| `insights.countUnpublished` | `walmart.api.insights.countUnpublished` | `read` | Get Count for Unpubished Item. |
| `insights.downloadCancellationsReport` | `walmart.api.insights.downloadCancellationsReport` | `read` | Returns the report of all the orders impacting Cancellations metrics. |
| `insights.downloadCarrierAccuracyReport` | `walmart.api.insights.downloadCarrierAccuracyReport` | `read` | Returns the report of all the orders impacting Simplified Shipping Settings Metrics. |
| `insights.downloadItemNotReceivedReport` | `walmart.api.insights.downloadItemNotReceivedReport` | `read` | Retrieves a Microsoft Excel (.xlsx) report of all orders contributing to item not received metrics. |
| `insights.downloadLateShipmentReport` | `walmart.api.insights.downloadLateShipmentReport` | `read` | Get a Microsoft Excel (.xlsx) report of all orders contributing to late shipment metrics. |
| `insights.downloadNegativeFeedbackReport` | `walmart.api.insights.downloadNegativeFeedbackReport` | `read` | Retrieves a Microsoft Excel (.xlsx) report of all orders contributing to negative feedback metrics. |
| `insights.downloadOnTimeDeliveryReport` | `walmart.api.insights.downloadOnTimeDeliveryReport` | `read` | Returns the report of all the orders impacting On-Time Delivery metrics. |
| `insights.downloadOnTimeShipmentReport` | `walmart.api.insights.downloadOnTimeShipmentReport` | `read` | Returns the report of all the orders impacting Simplified Shipping Settings Metrics. |
| `insights.downloadRefundsReport` | `walmart.api.insights.downloadRefundsReport` | `read` | Returns the report of all the orders impacting Refunds metrics. |
| `insights.downloadReturnsReport` | `walmart.api.insights.downloadReturnsReport` | `read` | Retrieves a Microsoft Excel (.xlsx) report of all orders contributing to returns metrics. |
| `insights.downloadSellerResponseReport` | `walmart.api.insights.downloadSellerResponseReport` | `read` | Returns the report of all the orders impacting Seller Response Rate metrics. |
| `insights.downloadShipFromAccuracyReport` | `walmart.api.insights.downloadShipFromAccuracyReport` | `read` | Returns the report of all the orders impacting Simplified Shipping Settings Metrics - Ship-from location accuracy. |
| `insights.downloadValidTrackingReport` | `walmart.api.insights.downloadValidTrackingReport` | `read` | Returns the report of all the orders impacting Valid Tracking Rate metrics. |
| `insights.getCancellations` | `walmart.api.insights.getCancellations` | `read` | Returns cancellations metrics, like percentage of orders canceled. |
| `insights.getCarrierAccuracy` | `walmart.api.insights.getCarrierAccuracy` | `read` | Returns Carrier Method Accuracy from Simplified Shipping Settings Metrics. |
| `insights.getIncentives` | `walmart.api.insights.getIncentives` | `read` | Call this endpoint to retrieve your Pro Seller tier and rewards status based on your account’s current standing in Walmart’s Pro Seller program. |
| `insights.getItemNotReceived` | `walmart.api.insights.getItemNotReceived` | `read` | Item Not Received Metrics , for orders which have Item Not Received. |
| `insights.getLateShipment` | `walmart.api.insights.getLateShipment` | `read` | This endpoint summarizes the late shipment metrics for orders that have been shipped after the expected date. |
| `insights.getListingQuality` | `walmart.api.insights.getListingQuality` | `read` | Get the total Listing Quality Score for a seller's entire item catalog. |
| `insights.getNegativeFeedback` | `walmart.api.insights.getNegativeFeedback` | `read` | Returns the negative feedback performance summary for the past N days (defaults to 60). |
| `insights.getOnTimeDelivery` | `walmart.api.insights.getOnTimeDelivery` | `read` | Returns On-Time Delivery metrics, like orders shipped on expected delivery time, not shipped on edt. |
| `insights.getOnTimeShipment` | `walmart.api.insights.getOnTimeShipment` | `read` | Returns On-time Shipment rates from Simplified Shipping Settings Metrics. |
| `insights.getRefunds` | `walmart.api.insights.getRefunds` | `read` | Returns refunds metrics, for orders which were returned. |
| `insights.getReturns` | `walmart.api.insights.getReturns` | `read` | Returns the seller's returns performance summary for the past N days (defaults to 60 days). |
| `insights.getSellerResponse` | `walmart.api.insights.getSellerResponse` | `read` | Returns Seller Response Rate metrics,like percentage of customer inquiries responded to within 48 hours of receipt. |
| `insights.getShipFromAccuracy` | `walmart.api.insights.getShipFromAccuracy` | `read` | Returns Ship-from location accuracies from Simplified Shipping Settings Metrics. |
| `insights.getValidTracking` | `walmart.api.insights.getValidTracking` | `read` | Returns Valid Tracking Rate metrics,like percent of orders with valid tracking information provided. |
| `insights.listQualityIssues` | `walmart.api.insights.listQualityIssues` | `read` | Get each item's listing quality details including: item quality score, offer score, content score and issues, and item performance. |
| `insights.listUnpublished` | `walmart.api.insights.listUnpublished` | `read` | Get Unpublished Items. |
| `inventory.get` | `walmart.api.inventory.get` | `read` | Read inventory for one SKU and its specified or default ship node. |
| `inventory.getNodes` | `walmart.api.inventory.getNodes` | `read` | Retrieve inventory balances by ship node for the requested SKU. |
| `inventory.listLegacyWfs` | `walmart.api.inventory.listLegacyWfs` | `read` | Returns Available-to-Sell quantities for your WFS items. |
| `inventory.listNodes` | `walmart.api.inventory.listNodes` | `read` | List seller inventory balances across SKUs and ship nodes. |
| `inventory.listWfs` | `walmart.api.inventory.listWfs` | `read` | List stock data for items managed by Walmart Fulfillment Services. |
| `inventory.update` | `walmart.api.inventory.update` | `write` | Set available inventory for a SKU at the specified or default ship node. |
| `inventory.updateNodes` | `walmart.api.inventory.updateNodes` | `write` | Set inventory quantities for the specified SKU across selected ship nodes. |
| `items.countByGroup` | `walmart.api.items.countByGroup` | `read` | This API retrieves the total number of items based on variant group information. |
| `items.countByStatus` | `walmart.api.items.countByStatus` | `read` | Count seller catalog records grouped or filtered by lifecycle and publishing status. |
| `items.get` | `walmart.api.items.get` | `read` | Get one Marketplace catalog item using a SKU or another supported product identifier. |
| `items.getAssociations` | `walmart.api.items.getAssociations` | `read` | The get item associations API allows you to retrieve the Shipping Templates and Fulfillment Centers associated with your item SKUs. |
| `items.getGtinExemption` | `walmart.api.items.getGtinExemption` | `read` | Sellers can query the details and status of their GTIN exemption submissions using various filter criteria. |
| `items.getSpec` | `walmart.api.items.getSpec` | `read` | Retrieve the item setup schema for a feed type, product types and schema version. |
| `items.getTaxonomy` | `walmart.api.items.getTaxonomy` | `read` | Read the catalog taxonomy and available product types for the selected feed definition. |
| `items.list` | `walmart.api.items.list` | `read` | List the seller catalog and filter items by SKU, GTIN, or listing status. |
| `items.retire` | `walmart.api.items.retire` | `destructive` | Retire a Marketplace item by SKU, removing the offer from sale. |
| `items.searchCatalog` | `walmart.api.items.searchCatalog` | `read` | Search the merchant catalog by keyword or structured catalog filters. |
| `items.searchWalmart` | `walmart.api.items.searchWalmart` | `read` | Look up matching items in the public Walmart catalog using supported search terms. |
| `lagTime.get` | `walmart.api.lagTime.get` | `read` | This API allows the retrieval of Lag Time for an item with a given SKU. |
| `lagTime.updateBulk` | `walmart.api.lagTime.updateBulk` | `destructive` | Update fulfillment lag time for multiple items in a single feed. |
| `multichannel.cancelOrder` | `walmart.api.multichannel.cancelOrder` | `destructive` | Cancels a customer fulfillment order that was created through Walmart Multichannel Solutions (MCS). |
| `multichannel.cancelReturn` | `walmart.api.multichannel.cancelReturn` | `destructive` | Cancels a customer return order created through Walmart Multichannel Solutions (MCS). |
| `multichannel.createChannel` | `walmart.api.multichannel.createChannel` | `write` | Set up a new sales channel for Walmart Multichannel Solutions (MCS). |
| `multichannel.createOrder` | `walmart.api.multichannel.createOrder` | `destructive` | Create a fulfillment order for a customer through Walmart Multichannel Solutions (MCS). |
| `multichannel.createReturn` | `walmart.api.multichannel.createReturn` | `destructive` | Creates a return order for a customer through Walmart Multichannel Solutions (MCS). |
| `multichannel.getOrderStatus` | `walmart.api.multichannel.getOrderStatus` | `read` | Returns a list of Walmart Multichannel Solutions (MCS) fulfillment orders with their current status and associated details. |
| `multichannel.getPromiseOptions` | `walmart.api.multichannel.getPromiseOptions` | `read` | Returns fulfillment options, delivery promise details, and estimated MCS fulfillment fees for an eligible item and offer. |
| `multichannel.getReturnStatus` | `walmart.api.multichannel.getReturnStatus` | `read` | Returns a list of customer return orders created through Walmart Multichannel Solutions (MCS), with the current status and associated details for each return. |
| `multichannel.listChannels` | `walmart.api.multichannel.listChannels` | `read` | Returns all sales channels configured for Walmart Multichannel Solutions (MCS) for a given partner ID, including sales channel name, ship-from address, return address, and carrier preferences for each channel. |
| `multichannel.updateChannel` | `walmart.api.multichannel.updateChannel` | `write` | Updates an existing Multichannel Solutions (MCS) sales channel details. |
| `orders.acknowledge` | `walmart.api.orders.acknowledge` | `write` | Acknowledge receipt of a released purchase order so it can be fulfilled. |
| `orders.cancelLines` | `walmart.api.orders.cancelLines` | `destructive` | Cancel selected order lines with cancellation reasons and quantities. |
| `orders.get` | `walmart.api.orders.get` | `read` | Get a purchase order and its line items using the Walmart purchase order ID. |
| `orders.list` | `walmart.api.orders.list` | `read` | List seller orders with date and status filters. Preserve the opaque nextCursor from the order-list metadata. |
| `orders.listReleased` | `walmart.api.orders.listReleased` | `read` | List new orders in Released status ready for seller fulfillment. |
| `orders.refundLines` | `walmart.api.orders.refundLines` | `destructive` | Issue refunds for selected order lines and charges. This moves money to the customer. |
| `orders.shipLines` | `walmart.api.orders.shipLines` | `destructive` | Mark selected order lines shipped and record the carrier and tracking details. |
| `payments.downloadReconciliation` | `walmart.api.payments.downloadReconciliation` | `read` | Seller can download the reconciliation report for a specific date using this API. |
| `payments.downloadReconciliationV1` | `walmart.api.payments.downloadReconciliationV1` | `read` | Seller can download the reconciliation report for a specific date using this API. |
| `payments.downloadTaxForm` | `walmart.api.payments.downloadTaxForm` | `read` | The Download Tax Form API downloads the selected tax form document as a byte stream. |
| `payments.getPerformance` | `walmart.api.payments.getPerformance` | `read` | This API will get a partner's current cycle performance. |
| `payments.getReconciliation` | `walmart.api.payments.getReconciliation` | `read` | This API will get a partner’s transaction details in JSON format for a specific date range (available only for v1 reports). |
| `payments.getStatement` | `walmart.api.payments.getStatement` | `read` | This API will get a partner's current cycle statement. |
| `payments.listReconciliationDates` | `walmart.api.payments.listReconciliationDates` | `read` | This API will list all the available Marketplace reconciliation report dates for the Seller. |
| `payments.listReconciliationDatesV1` | `walmart.api.payments.listReconciliationDatesV1` | `read` | This API will list all the available Marketplace reconciliation report dates for the Seller. |
| `payments.listTaxForms` | `walmart.api.payments.listTaxForms` | `read` | The Get Tax Forms API returns available tax forms for the authenticated seller, including form type and form ID. |
| `prices.assignStrategy` | `walmart.api.prices.assignStrategy` | `destructive` | Adds or removes one or more items from a repricer strategy. |
| `prices.createStrategy` | `walmart.api.prices.createStrategy` | `write` | Creates a new repricing strategy on Walmart Marketplace. |
| `prices.deleteStrategy` | `walmart.api.prices.deleteStrategy` | `destructive` | Deletes a repricer strategy. |
| `prices.enrollIncentives` | `walmart.api.prices.enrollIncentives` | `destructive` | Updates the enrollment status of specific items in the Walmart-funded incentives program. |
| `prices.enrollReducedFees` | `walmart.api.prices.enrollReducedFees` | `destructive` | You can use this API endpoint to enroll any eligible item to Reduced Referral Fee incentive. |
| `prices.getInsights` | `walmart.api.prices.getInsights` | `read` | Retrieve Walmart pricing recommendations and seller offer insights using the supplied filters. |
| `prices.listIncentives` | `walmart.api.prices.listIncentives` | `read` | List pricing incentives by enrollment status. |
| `prices.listStrategies` | `walmart.api.prices.listStrategies` | `read` | Get the seller’s repricing strategies and pricing rules. |
| `prices.update` | `walmart.api.prices.update` | `destructive` | Replace the Marketplace price on the offer for the selected SKU. |
| `prices.updateBulk` | `walmart.api.prices.updateBulk` | `destructive` | Updates prices and promotions in bulk for multiple items. |
| `prices.updateCapEnrollment` | `walmart.api.prices.updateCapEnrollment` | `destructive` | This API helps Sellers to completely opt-in or opt-out from CAP program. |
| `prices.updateIncentives` | `walmart.api.prices.updateIncentives` | `destructive` | Updates the enrollment status of all items in the Walmart-funded incentives program. |
| `prices.updateStrategy` | `walmart.api.prices.updateStrategy` | `destructive` | Updates an existing repricer strategy. |
| `promotions.get` | `walmart.api.promotions.get` | `read` | Retrieves a list of promotional prices for a single SKU. |
| `promotions.update` | `walmart.api.promotions.update` | `destructive` | Updates the promotional price. |
| `recommendations.getFulfillWithWfs` | `walmart.api.recommendations.getFulfillWithWfs` | `read` | Fulfill with WFS Recommendations (Recommendations API). |
| `recommendations.getRestock` | `walmart.api.recommendations.getRestock` | `read` | Restock Recommendations (Recommendations API). |
| `recommendations.getShipmentQuantities` | `walmart.api.recommendations.getShipmentQuantities` | `read` | Get recommended shipment quantities for the items that you plan to send to Walmart Fulfillment Services (WFS) in order to achieve optimal inventory levels. |
| `recommendations.getUnpublished` | `walmart.api.recommendations.getUnpublished` | `read` | This call helps you identify the estimated storage fees with Walmart for your unpublished WFS items. |
| `reports.createSchedule` | `walmart.api.reports.createSchedule` | `write` | Create a new report schedule based on the necessary parameters specified in the request body. |
| `reports.deleteSchedule` | `walmart.api.reports.deleteSchedule` | `destructive` | Remove an existing report schedule. |
| `reports.download` | `walmart.api.reports.download` | `read` | Fetch the generated report bytes using the provider’s temporary download URL. |
| `reports.get` | `walmart.api.reports.get` | `read` | Check a report generation request using the provider-issued request ID. |
| `reports.getSchedule` | `walmart.api.reports.getSchedule` | `read` | This API retrieves the details of a single report schedule based on the specified scheduleId. |
| `reports.list` | `walmart.api.reports.list` | `read` | List report requests for the selected report type and optional status and submission time filters. |
| `reports.listSchedules` | `walmart.api.reports.listSchedules` | `read` | This endpoint retrieves a list of all existing report schedules. |
| `reports.request` | `walmart.api.reports.request` | `write` | Queue a report of the requested type and keep the returned request ID for polling. |
| `reports.updateSchedule` | `walmart.api.reports.updateSchedule` | `write` | Modify an existing report schedule. |
| `returns.issueRefund` | `walmart.api.returns.issueRefund` | `destructive` | Issue a refund against a return order and selected refund lines. This moves money to the customer. |
| `returns.list` | `walmart.api.returns.list` | `read` | List Marketplace returns, with optional order, status and time filters. |
| `reviews.listCategories` | `walmart.api.reviews.listCategories` | `read` | List categories for items in the Review Accelerator program. |
| `reviews.listItems` | `walmart.api.reviews.listItems` | `read` | Use this endpoint to retrieve items by RAP status (ELIGIBLE, ENROLLED, COMPLETE). |
| `reviews.updateItems` | `walmart.api.reviews.updateItems` | `destructive` | Enroll or disenroll items in the Review Accelerator Program (RAP). |
| `richMedia.listAssets` | `walmart.api.richMedia.listAssets` | `read` | Retrieve rich media assets, including videos, from the seller catalog. |
| `richMedia.update` | `walmart.api.richMedia.update` | `destructive` | Create, update, or delink rich media assets for items in the seller catalog. |
| `settings.associateFulfillmentCenter` | `walmart.api.settings.associateFulfillmentCenter` | `write` | The Third-party fulfillment center association API allows sellers to activate or update the status of 3PL (third-party logistics) ship nodes associated with your Marketplace account. |
| `settings.createAccount` | `walmart.api.settings.createAccount` | `write` | The Create account level settings API lets you establish account level calendar configuration for your shipping operations. |
| `settings.createFulfillmentCenter` | `walmart.api.settings.createFulfillmentCenter` | `write` | The Create fulfillment center API sets up new fulfillment centers (also known as ship nodes) in Walmart Marketplace Settings. |
| `settings.createShippingTemplate` | `walmart.api.settings.createShippingTemplate` | `write` | The Create shipping templates API allows sellers to create custom shipping templates that define shipping methods, transit times, pricing logic, and geographic coverage. |
| `settings.deleteShippingTemplate` | `walmart.api.settings.deleteShippingTemplate` | `destructive` | The Delete shipping templates API lets you permanently remove existing shipping templates from Walmart Marketplace settings. |
| `settings.getAccount` | `walmart.api.settings.getAccount` | `read` | The Get account level settings API retrieves account-level shipping settings such as calendar day configurations, weekends, and additional days off. |
| `settings.getActivationStatus` | `walmart.api.settings.getActivationStatus` | `read` | The Get shipping template activation status API allows sellers to retrieve the current activation state of shipping templates at the account level. |
| `settings.getCoverage` | `walmart.api.settings.getCoverage` | `read` | The Get coverage for fulfillment centers API retrieves the geographic coverage areas associated with each fulfillment center (ship node) configured under a seller account. |
| `settings.getPartnerConfigurations` | `walmart.api.settings.getPartnerConfigurations` | `read` | The Get partner configurations API retrieves seller-level profile information and system configuration settings associated with a Marketplace partner account. |
| `settings.getShippingConfigurations` | `walmart.api.settings.getShippingConfigurations` | `read` | The Get shipping configurations API retrieves account-level shipping profile settings associated on your account. |
| `settings.getShippingTemplate` | `walmart.api.settings.getShippingTemplate` | `read` | The Get shipping template details API gives you specific shipping configurations for a single shipping template. |
| `settings.listCarrierMethods` | `walmart.api.settings.listCarrierMethods` | `read` | The Get carrier methods API retrieves the list of carrier methods available for use in Marketplace shipping configurations. |
| `settings.listFulfillmentCenters` | `walmart.api.settings.listFulfillmentCenters` | `read` | The Get all fulfillment centers API retrieves fulfillment centers (also known as ship nodes) information on your account. |
| `settings.listProviders` | `walmart.api.settings.listProviders` | `read` | The Get all third-party fulfillment providers API retrieves all third-party fulfillment providers (3PLs) available on the Walmart marketplace. |
| `settings.listShippingTemplates` | `walmart.api.settings.listShippingTemplates` | `read` | The Get all shipping templates API retrieves a list of all shipping templates configured on your account. |
| `settings.updateAccount` | `walmart.api.settings.updateAccount` | `write` | The Update account level settings API allows you to configure account-level calendar settings that impact shipping calculations and delivery promise logic. |
| `settings.updateFulfillmentCenter` | `walmart.api.settings.updateFulfillmentCenter` | `write` | The Update fulfillment center API helps you update your existing fulfillment centers (also known as a ship nodes) configuration in Marketplace Settings. |
| `settings.updateShippingTemplate` | `walmart.api.settings.updateShippingTemplate` | `write` | The Update shipping templates API lets you modify configurations on an existing shipping template, such as shipping methods, regions, transit times, and pricing rules. |
| `shipping.createLabel` | `walmart.api.shipping.createLabel` | `destructive` | This API generates shipping labels using the shipment information provided. |
| `shipping.createScanForm` | `walmart.api.shipping.createScanForm` | `destructive` | This API generates a scan form using the provided tracking numbers. |
| `shipping.discardLabel` | `walmart.api.shipping.discardLabel` | `destructive` | This API marks a generated label as discarded. |
| `shipping.getEstimate` | `walmart.api.shipping.getEstimate` | `read` | This API retrieves shipping cost estimates for available shipping services based on address and package (example, customer address, packaged weight.). |
| `shipping.getLabel` | `walmart.api.shipping.getLabel` | `read` | This API retrieves all label details generated for a purchase order ID. |
| `shipping.getLabelByTracking` | `walmart.api.shipping.getLabelByTracking` | `read` | This API retrieves label for a carrier & tracking number combination.The response to a successful call contains the tracking number with the pdf or image type based on the media type passed in Accept header. |
| `shipping.getScanForm` | `walmart.api.shipping.getScanForm` | `read` | This API retrieves a scan form for a given manifest ID. |
| `shipping.getShipOnDate` | `walmart.api.shipping.getShipOnDate` | `read` | This API retrieves the default ship-on-date, max ship-on-date, allowed ship dates, and estimated ship date (in MM/dd/yyyy format) for the given ship node. |
| `shipping.listCarriers` | `walmart.api.shipping.listCarriers` | `read` | This API retrieves all carriers supported by Ship With Walmart. |
| `shipping.listPackageTypes` | `walmart.api.shipping.listPackageTypes` | `read` | This API retrieves all supported package types for the selected carrier. |
| `simplifiedShipping.create` | `walmart.api.simplifiedShipping.create` | `write` | This API is used for creating the Account level configuration. |
| `simplifiedShipping.get` | `walmart.api.simplifiedShipping.get` | `read` | This API helps seller to fetch the Simplified Shipping Settings for a seller account and FC level configurations. |
| `simplifiedShipping.migrateOffers` | `walmart.api.simplifiedShipping.migrateOffers` | `destructive` | Move offers between manual shipping templates and simplified shipping settings. |
| `simplifiedShipping.update` | `walmart.api.simplifiedShipping.update` | `write` | This API is used for updating the Account level configuration. |
| `simplifiedShipping.updateCenter` | `walmart.api.simplifiedShipping.updateCenter` | `write` | Override configurations for one or more fulfillment centers. |
| `simulations.createItem` | `walmart.api.simulations.createItem` | `write` | This request creates new items in the Marketplace dynamic sandbox. |
| `simulations.createOrder` | `walmart.api.simulations.createOrder` | `write` | This request creates a new order in the Marketplace dynamic sandbox. |
| `simulations.createReturn` | `walmart.api.simulations.createReturn` | `write` | Simulates return creation for a given customer order and line item. |
| `simulations.deliverOrder` | `walmart.api.simulations.deliverOrder` | `write` | This request updates an order with delivery information in the Marketplace dynamic sandbox. |
| `simulations.getItem` | `walmart.api.simulations.getItem` | `read` | This request retrieves a specific item by SKU in your Marketplace simulation environment. |
| `simulations.listItems` | `walmart.api.simulations.listItems` | `read` | This request lists all items in the Marketplace dynamic sandbox. |
| `simulations.updateItem` | `walmart.api.simulations.updateItem` | `write` | This request updates existing items in the Marketplace dynamic sandbox. |
| `simulations.updateReturn` | `walmart.api.simulations.updateReturn` | `write` | Updates the return status and event tag for a simulated return. |
| `subscriptions.create` | `walmart.api.subscriptions.create` | `write` | Subscribe a destination URL to Marketplace event notifications. |
| `subscriptions.delete` | `walmart.api.subscriptions.delete` | `destructive` | Delete an existing Marketplace event subscription and stop delivery. |
| `subscriptions.list` | `walmart.api.subscriptions.list` | `read` | List the seller’s notification subscriptions with delivery authentication details masked. |
| `subscriptions.listEventTypes` | `walmart.api.subscriptions.listEventTypes` | `read` | List notification event types and supported resource categories and versions. |
| `subscriptions.test` | `walmart.api.subscriptions.test` | `destructive` | Send a test notification to a destination URL using a sample payload. |
| `subscriptions.update` | `walmart.api.subscriptions.update` | `write` | Change a notification subscription, its destination or its status. |
| `utilities.getPlatformStatus` | `walmart.api.utilities.getPlatformStatus` | `read` | Check the availability of Marketplace APIs. |
| `utilities.getTaxonomy` | `walmart.api.utilities.getTaxonomy` | `read` | The Taxonomy by Item spec API exposes the category taxonomy that Walmart.com uses to categorize items for each Item spec version. |
| `utilities.listCategories` | `walmart.api.utilities.listCategories` | `read` | Get list of categories for a specific department. |
| `utilities.listDepartments` | `walmart.api.utilities.listDepartments` | `read` | Get list of departments. |
| `walmartPlus.enroll` | `walmart.api.walmartPlus.enroll` | `destructive` | This API endpoint allows you to efficiently manage item participation in the Walmart+ program. |
| `wfs.bookCarrier` | `walmart.api.wfs.bookCarrier` | `destructive` | Accept the quoted shipping charges and book a carrier for a WFS inbound shipment. |
| `wfs.cancelBooking` | `walmart.api.wfs.cancelBooking` | `destructive` | Cancel carrier shipping charges within 24 hours for small parcel shipments and within 1 hour for LTL and FTL shipments, after accepting the estimated charges. |
| `wfs.cancelLegacyQuote` | `walmart.api.wfs.cancelLegacyQuote` | `destructive` | The purpose of this service is for seller to void the carrier shipping charges, within 24 hours after the estimated carrier charges have been accepted by the seller. |
| `wfs.cancelShipment` | `walmart.api.wfs.cancelShipment` | `destructive` | The purpose of this service is to cancel an inbound order. |
| `wfs.confirmLegacyQuote` | `walmart.api.wfs.confirmLegacyQuote` | `destructive` | Accept a legacy WFS carrier quote and its shipping charges. |
| `wfs.createLegacyQuotes` | `walmart.api.wfs.createLegacyQuotes` | `write` | The purpose of this service is to get the carrier rate quotes for WFS Preferred Carrier Program - FedEx parcel solution, when inbounding seller items from seller pickup point to Walmart fulfillment centers. |
| `wfs.createQuote` | `walmart.api.wfs.createQuote` | `write` | This API service provides carrier rate quotes for the Walmart Fulfillment Services (WFS) Preferred Carrier Program. |
| `wfs.createShipment` | `walmart.api.wfs.createShipment` | `destructive` | Once you’ve converted items to WFS, you are ready to start shipping items inbound to Walmart. |
| `wfs.createShipmentLabel` | `walmart.api.wfs.createShipmentLabel` | `write` | The purpose of this service is to generate WFS Receiving Labels in various formats for receiving purposes. |
| `wfs.downloadBillOfLading` | `walmart.api.wfs.downloadBillOfLading` | `read` | Generates a Bill of Lading (BOL) PDF for a successfully booked LTL shipment. |
| `wfs.downloadInventoryHealth` | `walmart.api.wfs.downloadInventoryHealth` | `read` | Returns all the information associated with Seller's items that are set up on Walmart Fulfillment Services (WFS) platform. |
| `wfs.downloadLabel` | `walmart.api.wfs.downloadLabel` | `read` | Download the labels of booked shipments. |
| `wfs.downloadReconciliation` | `walmart.api.wfs.downloadReconciliation` | `read` | The Inventory Reconciliation Report API provides a summary of your net inventory changes during a selected time frame. |
| `wfs.generateLabel` | `walmart.api.wfs.generateLabel` | `write` | Produce labels for booked shipments. |
| `wfs.getBooking` | `walmart.api.wfs.getBooking` | `read` | Check the status of a booking or to retrieve booking details after accepting the estimated charges. |
| `wfs.getInventoryLog` | `walmart.api.wfs.getInventoryLog` | `read` | Returns inventory activity logs for a seller's items stored in Walmart Fulfillment Services (WFS) fulfillment centers. |
| `wfs.getLegacyLabel` | `walmart.api.wfs.getLegacyLabel` | `read` | The purpose of this service is to generate WFS shipping labels in pdf format for receiving purpose. |
| `wfs.getLegacyQuote` | `walmart.api.wfs.getLegacyQuote` | `read` | The purpose of this service is to get the carrier rate quotes for WFS Preferred Carrier Program - FedEx parcel solution, when inbounding seller items from seller pickup point to Walmart fulfillment centers. |
| `wfs.getPickupSchedule` | `walmart.api.wfs.getPickupSchedule` | `read` | Use this endpoint to retrieve scheduled pickup details of the booked shipment. |
| `wfs.getQuotes` | `walmart.api.wfs.getQuotes` | `read` | This API provides carrier rate quotes for the Walmart Fulfillment Services (WFS) Preferred Carrier Program. |
| `wfs.getTracking` | `walmart.api.wfs.getTracking` | `read` | This API provides real-time updates and status information for shipments, deliveries. |
| `wfs.listShipmentErrors` | `walmart.api.wfs.listShipmentErrors` | `read` | After Sellers request to create an Inbound Order, WFS may return error responses with error codes. |
| `wfs.listShipmentItems` | `walmart.api.wfs.listShipmentItems` | `read` | List the items in a WFS inbound shipment. |
| `wfs.listShipments` | `walmart.api.wfs.listShipments` | `read` | List WFS inbound shipments and their current status. |
| `wfs.previewInbound` | `walmart.api.wfs.previewInbound` | `read` | The new Fetch Inbound Preview API allows you to preview the shipment destinations for Inventory Transfer Services, self-distribution, or single destination shipments. |
| `wfs.printLegacyLabel` | `walmart.api.wfs.printLegacyLabel` | `read` | The purpose of this service is for sellers to print carrier shipping label. |
| `wfs.searchHazmatItems` | `walmart.api.wfs.searchHazmatItems` | `read` | See a list of items that are on hold for hazmat compliance review, including items with an In Review, Action Needed, and Prohibited status. |
| `wfs.updatePickup` | `walmart.api.wfs.updatePickup` | `write` | Use this endpoint to adjust the scheduled date for a confirmed carrier pickup of an inbound Walmart Preferred Carrier (WPC) shipments. |
| `wfs.updateQuantity` | `walmart.api.wfs.updateQuantity` | `write` | Modify the shipment quantity before the shipment arrives at the Walmart Fulfillment Centers (WFS). |
| `wfs.updateTracking` | `walmart.api.wfs.updateTracking` | `write` | The purpose of this service is to capture tracking information from sellers. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/walmart

## License

Apache-2.0
