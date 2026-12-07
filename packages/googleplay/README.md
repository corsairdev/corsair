# @corsair-dev/googleplay

Manage Android app releases, store listings, monetization, purchases, orders, and reviews through the Google Play Developer API.

## Install

```bash
pnpm add @corsair-dev/googleplay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.dataSafety` | `googleplay.api.applications.dataSafety` | `write` | Writes the Safety Labels declaration of an app. |
| `applications.deviceTierConfigs.create` | `googleplay.api.applications.deviceTierConfigs.create` | `write` | Creates a new device tier config for an app. |
| `applications.deviceTierConfigs.get` | `googleplay.api.applications.deviceTierConfigs.get` | `read` | Returns a particular device tier config. |
| `applications.deviceTierConfigs.list` | `googleplay.api.applications.deviceTierConfigs.list` | `read` | Returns created device tier configs, ordered by descending creation time. |
| `applications.tracks.releases.list` | `googleplay.api.applications.tracks.releases.list` | `read` | Returns the list of all releases for a given track. This excludes any releases that are obsolete. |
| `appRecovery.addTargeting` | `googleplay.api.appRecovery.addTargeting` | `write` | Incrementally update targeting for a recovery action. Note that only the criteria selected during the creation of recovery action can be expanded. |
| `appRecovery.cancel` | `googleplay.api.appRecovery.cancel` | `destructive` | Cancel an already executing app recovery action. Note that this action changes status of the recovery action to CANCELED. |
| `appRecovery.create` | `googleplay.api.appRecovery.create` | `write` | Create an app recovery action with recovery status as DRAFT. Note that this action does not execute the recovery action. |
| `appRecovery.deploy` | `googleplay.api.appRecovery.deploy` | `destructive` | Deploy an already created app recovery action with recovery status DRAFT. Note that this action activates the recovery action for all targeted users and changes its status to ACTIVE. |
| `appRecovery.list` | `googleplay.api.appRecovery.list` | `read` | List all app recovery action resources associated with a particular package name and app version. |
| `appSigning.enrollApp` | `googleplay.api.appSigning.enrollApp` | `destructive` | Enrolls an app in Play App Signing using a self-hosted Google Cloud KMS key. Warning: Do not use this method for standard Play App Signing enrollment. * Standard enrollment with Google-generated or Google-managed keys cannot be done via API. * This advanced API is strictly for enterprise organizations with mandatory compliance, regulatory, or policy requirements to retain key custody in an external Google Cloud KMS instance. * Prerequisites: Requires an active, properly configured Google Cloud KMS key with appropriate IAM permissions granted to Google Play before calling this method. See Help Center: https://support.google.com/googleplay/android-developer/answer/9842756 |
| `appSigning.rotateAppSigningKey` | `googleplay.api.appSigning.rotateAppSigningKey` | `destructive` | Rotates an app's signing key to a new self-hosted Google Cloud KMS key. Warning: This method only applies to apps enrolled with self-hosted Cloud KMS keys. For apps using standard Google-managed Play App Signing, key rotation requests must be initiated through the Google Play Console UI. See Help Center: https://support.google.com/googleplay/android-developer/answer/9842756 |
| `edits.apks.addexternallyhosted` | `googleplay.api.edits.apks.addexternallyhosted` | `write` | Creates a new APK without uploading the APK itself to Google Play, instead hosting the APK at a specified URL. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations. |
| `edits.apks.list` | `googleplay.api.edits.apks.list` | `read` | Lists all current APKs of the app and edit. |
| `edits.apks.upload` | `googleplay.api.edits.apks.upload` | `destructive` | Uploads an APK and adds to the current edit. |
| `edits.bundles.list` | `googleplay.api.edits.bundles.list` | `read` | Lists all current Android App Bundles of the app and edit. |
| `edits.bundles.upload` | `googleplay.api.edits.bundles.upload` | `destructive` | Uploads a new Android App Bundle to this edit. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java. |
| `edits.commit` | `googleplay.api.edits.commit` | `destructive` | Commits an app edit. |
| `edits.countryavailability.get` | `googleplay.api.edits.countryavailability.get` | `read` | Gets country availability. |
| `edits.delete` | `googleplay.api.edits.delete` | `destructive` | Deletes an app edit. |
| `edits.deobfuscationFiles.upload` | `googleplay.api.edits.deobfuscationFiles.upload` | `destructive` | Uploads a new deobfuscation file and attaches to the specified APK. |
| `edits.details.get` | `googleplay.api.edits.details.get` | `read` | Gets details of an app. |
| `edits.details.patch` | `googleplay.api.edits.details.patch` | `write` | Patches details of an app. |
| `edits.details.update` | `googleplay.api.edits.details.update` | `write` | Updates details of an app. |
| `edits.expansionFiles.get` | `googleplay.api.edits.expansionFiles.get` | `read` | Fetches the expansion file configuration for the specified APK. |
| `edits.expansionFiles.patch` | `googleplay.api.edits.expansionFiles.patch` | `write` | Patches the APK's expansion file configuration to reference another APK's expansion file. To add a new expansion file use the Upload method. |
| `edits.expansionFiles.update` | `googleplay.api.edits.expansionFiles.update` | `write` | Updates the APK's expansion file configuration to reference another APK's expansion file. To add a new expansion file use the Upload method. |
| `edits.expansionFiles.upload` | `googleplay.api.edits.expansionFiles.upload` | `destructive` | Uploads a new expansion file and attaches to the specified APK. |
| `edits.get` | `googleplay.api.edits.get` | `read` | Gets an app edit. |
| `edits.images.delete` | `googleplay.api.edits.images.delete` | `destructive` | Deletes the image (specified by id) from the edit. |
| `edits.images.deleteAll` | `googleplay.api.edits.images.deleteAll` | `destructive` | Deletes all images for the specified language and image type. Returns an empty response if no images are found. |
| `edits.images.list` | `googleplay.api.edits.images.list` | `read` | Lists all images. The response may be empty. |
| `edits.images.upload` | `googleplay.api.edits.images.upload` | `destructive` | Uploads an image of the specified language and image type, and adds to the edit. |
| `edits.insert` | `googleplay.api.edits.insert` | `write` | Creates a new edit for an app. |
| `edits.listings.delete` | `googleplay.api.edits.listings.delete` | `destructive` | Deletes a localized store listing. |
| `edits.listings.deleteAll` | `googleplay.api.edits.listings.deleteAll` | `destructive` | Deletes all store listings. |
| `edits.listings.get` | `googleplay.api.edits.listings.get` | `read` | Gets a localized store listing. |
| `edits.listings.list` | `googleplay.api.edits.listings.list` | `read` | Lists all localized store listings. |
| `edits.listings.patch` | `googleplay.api.edits.listings.patch` | `write` | Patches a localized store listing. |
| `edits.listings.update` | `googleplay.api.edits.listings.update` | `write` | Creates or updates a localized store listing. |
| `edits.testers.get` | `googleplay.api.edits.testers.get` | `read` | Gets testers. Note: Testers resource does not support email lists. |
| `edits.testers.patch` | `googleplay.api.edits.testers.patch` | `write` | Patches testers. Note: Testers resource does not support email lists. |
| `edits.testers.update` | `googleplay.api.edits.testers.update` | `write` | Updates testers. Note: Testers resource does not support email lists. |
| `edits.tracks.create` | `googleplay.api.edits.tracks.create` | `write` | Creates a new track. |
| `edits.tracks.get` | `googleplay.api.edits.tracks.get` | `read` | Gets a track. |
| `edits.tracks.list` | `googleplay.api.edits.tracks.list` | `read` | Lists all tracks. |
| `edits.tracks.patch` | `googleplay.api.edits.tracks.patch` | `write` | Patches a track. |
| `edits.tracks.update` | `googleplay.api.edits.tracks.update` | `write` | Updates a track. |
| `edits.validate` | `googleplay.api.edits.validate` | `read` | Validates an app edit. |
| `externalTransactions.create` | `googleplay.api.externalTransactions.create` | `destructive` | Creates a new external transaction. |
| `externalTransactions.get` | `googleplay.api.externalTransactions.get` | `read` | Gets an existing external transaction. |
| `externalTransactions.refund` | `googleplay.api.externalTransactions.refund` | `destructive` | Refunds or partially refunds an existing external transaction. |
| `generatedApks.download` | `googleplay.api.generatedApks.download` | `read` | Downloads a single signed APK generated from an app bundle. |
| `generatedApks.list` | `googleplay.api.generatedApks.list` | `read` | Returns download metadata for all APKs that were generated from a given app bundle. |
| `grants.create` | `googleplay.api.grants.create` | `write` | Grant access for a user to the given package. |
| `grants.delete` | `googleplay.api.grants.delete` | `destructive` | Removes all access for the user to the given package or developer account. |
| `grants.patch` | `googleplay.api.grants.patch` | `write` | Updates access for the user to the given package. |
| `inappproducts.batchDelete` | `googleplay.api.inappproducts.batchDelete` | `write` | Deletes in-app products (managed products or subscriptions). Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. This method should not be used to delete subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.batchGet` | `googleplay.api.inappproducts.batchGet` | `read` | Reads multiple in-app products, which can be managed products or subscriptions. This method should not be used to retrieve subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.batchUpdate` | `googleplay.api.inappproducts.batchUpdate` | `write` | Updates or inserts one or more in-app products (managed products or subscriptions). Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. This method should no longer be used to update subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.delete` | `googleplay.api.inappproducts.delete` | `destructive` | Deletes an in-app product (a managed product or a subscription). This method should no longer be used to delete subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.get` | `googleplay.api.inappproducts.get` | `read` | Gets an in-app product, which can be a managed product or a subscription. This method should no longer be used to retrieve subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.insert` | `googleplay.api.inappproducts.insert` | `write` | Creates an in-app product (a managed product or a subscription). This method should no longer be used to create subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.list` | `googleplay.api.inappproducts.list` | `read` | Lists all in-app products - both managed products and subscriptions. If an app has a large number of in-app products, the response may be paginated. In this case the response field `tokenPagination.nextPageToken` will be set and the caller should provide its value as a `token` request parameter to retrieve the next page. This method should no longer be used to retrieve subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.patch` | `googleplay.api.inappproducts.patch` | `write` | Patches an in-app product (a managed product or a subscription). This method should no longer be used to update subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `inappproducts.update` | `googleplay.api.inappproducts.update` | `write` | Updates an in-app product (a managed product or a subscription). This method should no longer be used to update subscriptions. See [this article](https://android-developers.googleblog.com/2023/06/changes-to-google-play-developer-api-june-2023.html) for more information. |
| `internalAppSharingArtifacts.uploadApk` | `googleplay.api.internalAppSharingArtifacts.uploadApk` | `destructive` | Uploads an APK to internal app sharing. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java. |
| `internalAppSharingArtifacts.uploadBundle` | `googleplay.api.internalAppSharingArtifacts.uploadBundle` | `destructive` | Uploads an app bundle to internal app sharing. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java. |
| `monetization.convertRegionPrices` | `googleplay.api.monetization.convertRegionPrices` | `read` | Calculates the region prices, using today's exchange rate and country-specific pricing patterns, based on the price in the request for a set of regions. |
| `monetization.oneTimeProducts.batchDelete` | `googleplay.api.monetization.oneTimeProducts.batchDelete` | `destructive` | Deletes one or more one-time products. |
| `monetization.oneTimeProducts.batchGet` | `googleplay.api.monetization.oneTimeProducts.batchGet` | `read` | Reads one or more one-time products. |
| `monetization.oneTimeProducts.batchUpdate` | `googleplay.api.monetization.oneTimeProducts.batchUpdate` | `write` | Creates or updates one or more one-time products. |
| `monetization.oneTimeProducts.delete` | `googleplay.api.monetization.oneTimeProducts.delete` | `destructive` | Deletes a one-time product. |
| `monetization.oneTimeProducts.get` | `googleplay.api.monetization.oneTimeProducts.get` | `read` | Reads a single one-time product. |
| `monetization.oneTimeProducts.list` | `googleplay.api.monetization.oneTimeProducts.list` | `read` | Lists all one-time products under a given app. |
| `monetization.oneTimeProducts.patch` | `googleplay.api.monetization.oneTimeProducts.patch` | `write` | Creates or updates a one-time product. |
| `monetization.oneTimeProducts.purchaseOptions.batchDelete` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.batchDelete` | `destructive` | Deletes purchase options across one or multiple one-time products. By default this operation will fail if there are any existing offers under the deleted purchase options. Use the force parameter to override the default behavior. |
| `monetization.oneTimeProducts.purchaseOptions.batchUpdateStates` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.batchUpdateStates` | `write` | Activates or deactivates purchase options across one or multiple one-time products. |
| `monetization.oneTimeProducts.purchaseOptions.offers.activate` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.activate` | `write` | Activates a one-time product offer. |
| `monetization.oneTimeProducts.purchaseOptions.offers.batchDelete` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.batchDelete` | `destructive` | Deletes one or more one-time product offers. |
| `monetization.oneTimeProducts.purchaseOptions.offers.batchGet` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.batchGet` | `read` | Reads one or more one-time product offers. |
| `monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate` | `write` | Creates or updates one or more one-time product offers. |
| `monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates` | `write` | Updates a batch of one-time product offer states. |
| `monetization.oneTimeProducts.purchaseOptions.offers.cancel` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.cancel` | `destructive` | Cancels a one-time product offer. |
| `monetization.oneTimeProducts.purchaseOptions.offers.deactivate` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.deactivate` | `write` | Deactivates a one-time product offer. |
| `monetization.oneTimeProducts.purchaseOptions.offers.list` | `googleplay.api.monetization.oneTimeProducts.purchaseOptions.offers.list` | `read` | Lists all offers under a given app, product, or purchase option. |
| `monetization.subscriptions.basePlans.activate` | `googleplay.api.monetization.subscriptions.basePlans.activate` | `write` | Activates a base plan. Once activated, base plans will be available to new subscribers. |
| `monetization.subscriptions.basePlans.batchMigratePrices` | `googleplay.api.monetization.subscriptions.basePlans.batchMigratePrices` | `destructive` | Batch variant of the MigrateBasePlanPrices endpoint. Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. |
| `monetization.subscriptions.basePlans.batchUpdateStates` | `googleplay.api.monetization.subscriptions.basePlans.batchUpdateStates` | `write` | Activates or deactivates base plans across one or multiple subscriptions. Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. |
| `monetization.subscriptions.basePlans.deactivate` | `googleplay.api.monetization.subscriptions.basePlans.deactivate` | `write` | Deactivates a base plan. Once deactivated, the base plan will become unavailable to new subscribers, but existing subscribers will maintain their subscription |
| `monetization.subscriptions.basePlans.delete` | `googleplay.api.monetization.subscriptions.basePlans.delete` | `destructive` | Deletes a base plan. Can only be done for draft base plans. This action is irreversible. |
| `monetization.subscriptions.basePlans.migratePrices` | `googleplay.api.monetization.subscriptions.basePlans.migratePrices` | `destructive` | Migrates subscribers from one or more legacy price cohorts to the current price. Requests result in Google Play notifying affected subscribers. Only up to 250 simultaneous legacy price cohorts are supported. |
| `monetization.subscriptions.basePlans.offers.activate` | `googleplay.api.monetization.subscriptions.basePlans.offers.activate` | `write` | Activates a subscription offer. Once activated, subscription offers will be available to new subscribers. |
| `monetization.subscriptions.basePlans.offers.batchGet` | `googleplay.api.monetization.subscriptions.basePlans.offers.batchGet` | `read` | Reads one or more subscription offers. |
| `monetization.subscriptions.basePlans.offers.batchUpdate` | `googleplay.api.monetization.subscriptions.basePlans.offers.batchUpdate` | `write` | Updates a batch of subscription offers. Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. |
| `monetization.subscriptions.basePlans.offers.batchUpdateStates` | `googleplay.api.monetization.subscriptions.basePlans.offers.batchUpdateStates` | `write` | Updates a batch of subscription offer states. Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. |
| `monetization.subscriptions.basePlans.offers.create` | `googleplay.api.monetization.subscriptions.basePlans.offers.create` | `write` | Creates a new subscription offer. Only auto-renewing base plans can have subscription offers. The offer state will be DRAFT until it is activated. |
| `monetization.subscriptions.basePlans.offers.deactivate` | `googleplay.api.monetization.subscriptions.basePlans.offers.deactivate` | `write` | Deactivates a subscription offer. Once deactivated, existing subscribers will maintain their subscription, but the offer will become unavailable to new subscribers. |
| `monetization.subscriptions.basePlans.offers.delete` | `googleplay.api.monetization.subscriptions.basePlans.offers.delete` | `destructive` | Deletes a subscription offer. Can only be done for draft offers. This action is irreversible. |
| `monetization.subscriptions.basePlans.offers.get` | `googleplay.api.monetization.subscriptions.basePlans.offers.get` | `read` | Reads a single offer |
| `monetization.subscriptions.basePlans.offers.list` | `googleplay.api.monetization.subscriptions.basePlans.offers.list` | `read` | Lists all offers under a given subscription. |
| `monetization.subscriptions.basePlans.offers.patch` | `googleplay.api.monetization.subscriptions.basePlans.offers.patch` | `write` | Updates an existing subscription offer. |
| `monetization.subscriptions.batchGet` | `googleplay.api.monetization.subscriptions.batchGet` | `read` | Reads one or more subscriptions. |
| `monetization.subscriptions.batchUpdate` | `googleplay.api.monetization.subscriptions.batchUpdate` | `write` | Updates a batch of subscriptions. Set the latencyTolerance field on nested requests to PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT to achieve maximum update throughput. |
| `monetization.subscriptions.create` | `googleplay.api.monetization.subscriptions.create` | `write` | Creates a new subscription. Newly added base plans will remain in draft state until activated. |
| `monetization.subscriptions.delete` | `googleplay.api.monetization.subscriptions.delete` | `destructive` | Deletes a subscription. A subscription can only be deleted if it has never had a base plan published. |
| `monetization.subscriptions.get` | `googleplay.api.monetization.subscriptions.get` | `read` | Reads a single subscription. |
| `monetization.subscriptions.list` | `googleplay.api.monetization.subscriptions.list` | `read` | Lists all subscriptions under a given app. |
| `monetization.subscriptions.patch` | `googleplay.api.monetization.subscriptions.patch` | `write` | Updates an existing subscription. |
| `orders.batchGet` | `googleplay.api.orders.batchGet` | `read` | Get order details for a list of orders. |
| `orders.get` | `googleplay.api.orders.get` | `read` | Get order details for a single order. |
| `orders.refund` | `googleplay.api.orders.refund` | `destructive` | Refunds a user's subscription or in-app purchase order. Orders older than 3 years cannot be refunded. |
| `orders.reviewRefund` | `googleplay.api.orders.reviewRefund` | `destructive` | Provide refund preference and purchase usage for a chargeback request |
| `purchases.products.acknowledge` | `googleplay.api.purchases.products.acknowledge` | `write` | Acknowledges a purchase of an inapp item. |
| `purchases.products.consume` | `googleplay.api.purchases.products.consume` | `destructive` | Consumes a purchase for an inapp item. |
| `purchases.products.get` | `googleplay.api.purchases.products.get` | `read` | Checks the purchase and consumption status of an inapp item. |
| `purchases.productsV2.get` | `googleplay.api.purchases.productsV2.get` | `read` | Checks the purchase and consumption status of an inapp item. |
| `purchases.subscriptions.acknowledge` | `googleplay.api.purchases.subscriptions.acknowledge` | `write` | Acknowledges a subscription purchase. |
| `purchases.subscriptionsV2.activateoffertargeting` | `googleplay.api.purchases.subscriptionsV2.activateoffertargeting` | `write` | Activates targeting for a specific offer. |
| `purchases.subscriptionsV2.cancel` | `googleplay.api.purchases.subscriptionsV2.cancel` | `destructive` | Cancel a subscription purchase for the user. |
| `purchases.subscriptionsV2.cancelplantransition` | `googleplay.api.purchases.subscriptionsV2.cancelplantransition` | `destructive` | Cancel a plan transition for a subscription. |
| `purchases.subscriptionsV2.deactivateoffertargeting` | `googleplay.api.purchases.subscriptionsV2.deactivateoffertargeting` | `write` | Deactivates targeting for a specific offer. |
| `purchases.subscriptionsV2.defer` | `googleplay.api.purchases.subscriptionsV2.defer` | `write` | Defers the renewal of a subscription. |
| `purchases.subscriptionsV2.get` | `googleplay.api.purchases.subscriptionsV2.get` | `read` | Get metadata about a subscription |
| `purchases.subscriptionsV2.revoke` | `googleplay.api.purchases.subscriptionsV2.revoke` | `destructive` | Revoke a subscription purchase for the user. |
| `purchases.subscriptionsV2.scheduleplantransition` | `googleplay.api.purchases.subscriptionsV2.scheduleplantransition` | `write` | Schedule a plan transition for a subscription. |
| `purchases.voidedPurchases.list` | `googleplay.api.purchases.voidedPurchases.list` | `read` | Lists the purchases that were canceled, refunded or charged-back. |
| `reviews.get` | `googleplay.api.reviews.get` | `read` | Gets a single review. |
| `reviews.list` | `googleplay.api.reviews.list` | `read` | Lists all reviews. |
| `reviews.reply` | `googleplay.api.reviews.reply` | `destructive` | Replies to a single review, or updates an existing reply. |
| `systemApks.variants.create` | `googleplay.api.systemApks.variants.create` | `write` | Creates an APK which is suitable for inclusion in a system image from an already uploaded Android App Bundle. |
| `systemApks.variants.download` | `googleplay.api.systemApks.variants.download` | `read` | Downloads a previously created system APK which is suitable for inclusion in a system image. |
| `systemApks.variants.get` | `googleplay.api.systemApks.variants.get` | `read` | Returns a previously created system APK variant. |
| `systemApks.variants.list` | `googleplay.api.systemApks.variants.list` | `read` | Returns the list of previously created system APK variants. |
| `users.create` | `googleplay.api.users.create` | `write` | Grant access for a user to the given developer account. |
| `users.delete` | `googleplay.api.users.delete` | `destructive` | Removes all access for the user to the given developer account. |
| `users.list` | `googleplay.api.users.list` | `read` | Lists all users with access to a developer account. |
| `users.patch` | `googleplay.api.users.patch` | `write` | Updates access for the user to the developer account. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googleplay

## License

Apache-2.0
