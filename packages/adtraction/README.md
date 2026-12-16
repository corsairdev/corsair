# @corsair-dev/adtraction

Manage Adtraction affiliate programs, tracking links and reports.

## Install

```bash
pnpm add @corsair-dev/adtraction
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `advertiserAccount.get` | `adtraction.api.advertiserAccount.get` | `read` | Returns details about your Adtraction advertiser account. |
| `advertiserAdjustments.list` | `adtraction.api.advertiserAdjustments.list` | `read` | Adjustments are amounts added to or removed from your costs outside of tracked transactions: commission added to or removed from a partner, and Adtraction platform costs such as the Monthly fee and the Minimum monthly spend fee. Adjustments are not included in the transactions or statistics endpoints. Lists the booked adjustments on your account during a specified accounting period, both partner adjustments and platform adjustments. |
| `advertiserChannels.list` | `adtraction.api.advertiserChannels.list` | `read` | A channel is where a partner places banners or links to promote your partner program. It can be, for example, a website, a blog or a newsletter. It may also be paid advertising on, for example, Adwords or Facebook. |
| `advertiserChannels.update` | `adtraction.api.advertiserChannels.update` | `destructive` | A channel is where a partner places banners or links to promote your partner program. It can be, for example, a website, a blog or a newsletter. It may also be paid advertising on, for example, Adwords or Facebook. |
| `advertiserClicks.list` | `adtraction.api.advertiserClicks.list` | `read` | Lists clicks tracked in your account during a specified time period. NB: clicks older than 14 months are not available. |
| `advertiserCoupons.create` | `adtraction.api.advertiserCoupons.create` | `destructive` | Assigns a unique coupon code to a specified channel, which allows the code to be used for coupon code tracking. |
| `advertiserSegments.list` | `adtraction.api.advertiserSegments.list` | `read` | Returns the commission segments in your partner program, as well as the partner channels assigned to each segment. |
| `advertiserStatistics.get` | `adtraction.api.advertiserStatistics.get` | `read` | The Adtraction system tracks ad impressions, clicks, transactions and the corresponding commission for each channel in your partner program. Returns the aggregation of statistics across a defined time period. |
| `advertiserStatistics.listByAd` | `adtraction.api.advertiserStatistics.listByAd` | `read` | Returns the aggregation of statistics, grouped by ad, across a defined time period. |
| `advertiserStatistics.listByChannel` | `adtraction.api.advertiserStatistics.listByChannel` | `read` | Returns the aggregation of statistics, grouped by channel, across a defined time period. |
| `advertiserStatistics.listByDay` | `adtraction.api.advertiserStatistics.listByDay` | `read` | Returns the aggregation of statistics, grouped by day, across a defined time period. |
| `advertiserStatistics.listBySegment` | `adtraction.api.advertiserStatistics.listBySegment` | `read` | Returns the aggregation of statistics, grouped by commission segment, across a defined time period. |
| `advertiserTransactions.list` | `adtraction.api.advertiserTransactions.list` | `read` | Events that generate commission are tracked in your Adtraction account. Lists transactions tracked in your account during a specified time period. |
| `advertiserTransactions.update` | `adtraction.api.advertiserTransactions.update` | `destructive` | Events that generate commission are tracked in your Adtraction account. Approves or rejects a pending transaction or open claim, or changes its order value. The transaction is identified by its orderId . |
| `applications.list` | `adtraction.api.applications.list` | `read` | Channels that are approved in the Adtraction system may apply to partner programs. Each partner program has rules about what kind of advertising is permitted. Lists the status of all your applications to partner programs. |
| `balances.get` | `adtraction.api.balances.get` | `read` | Commission earned from advertisers on the Adtraction platform will accumulate in the account balance in your Adtraction account. Retrieves your account balance for a specified currency (ISO 4217). |
| `claims.submit` | `adtraction.api.claims.submit` | `destructive` | Creates a claim for an untracked transaction. The commissionId can be obtained by using /partner/programs/commissions . |
| `commissions.getByPaymentStatus` | `adtraction.api.commissions.getByPaymentStatus` | `read` | Returns the aggregation of commission earned across a defined time period, grouped by payment status. |
| `commissions.getByTransactionStatus` | `adtraction.api.commissions.getByTransactionStatus` | `read` | Returns the aggregation of commission earned across a defined time period, grouped by transaction status. |
| `commissions.getByType` | `adtraction.api.commissions.getByType` | `read` | Returns the aggregation of commission earned across a defined time period, grouped by type. |
| `commissions.listTypes` | `adtraction.api.commissions.listTypes` | `read` | Each partner program on the Adtraction platform offers one or several types of commissions, such as commission for a confirmed purchase or a newsletter signup. List all the commission types available for a partner program. Using channelId as input will return the commissions of the segment that the channel currently belongs to. |
| `currencies.list` | `adtraction.api.currencies.list` | `read` | Lists all active currencies on the Adtraction platform. |
| `exclusiveCoupons.get` | `adtraction.api.exclusiveCoupons.get` | `destructive` | If an advertiser has provided you with exclusive coupon codes specific to your channel, you have the ability to retrieve these codes individually. Retrieves an exclusive coupon code for a specified program and channel. You will need to input a unique ID for each code. |
| `markets.list` | `adtraction.api.markets.list` | `read` | Adtraction offers partner programs on several geographical markets. Lists the markets on which Adtraction offers partner programs. |
| `offers.list` | `adtraction.api.offers.list` | `read` | Lists coupon codes, vouchers and offers available for partner programs on the Adtraction platform. |
| `partnerAdjustments.list` | `adtraction.api.partnerAdjustments.list` | `read` | Adjustments are amounts added to or removed from your commission outside of tracked transactions: bonuses, corrections, fixed price deals and Adtraction fees. Adjustments are not included in the transactions or statistics endpoints. This endpoint is also available at POST /v2/affiliate/transactions/adjustments . |
| `partnerChannels.list` | `adtraction.api.partnerChannels.list` | `read` | A channel is where a partner places banners or links to earn commission. It can be a website, a blog or a newsletter. It may also be paid advertising on, for example, Adwords or Facebook. |
| `partnerClicks.list` | `adtraction.api.partnerClicks.list` | `read` | Lists clicks tracked in your account during a specified time period. |
| `partnerStatistics.get` | `adtraction.api.partnerStatistics.get` | `read` | The Adtraction system tracks ad impressions, clicks, transactions and the corresponding commission for each channel and partner program. Returns the aggregation of statistics across a defined time period. |
| `partnerStatistics.getByEpi` | `adtraction.api.partnerStatistics.getByEpi` | `read` | Returns the aggregation of statistics, grouped by EPI values, across a defined time period. |
| `partnerStatistics.listByAd` | `adtraction.api.partnerStatistics.listByAd` | `read` | Returns the aggregation of statistics, grouped by ad, across a defined time period. |
| `partnerStatistics.listByChannel` | `adtraction.api.partnerStatistics.listByChannel` | `read` | Returns the aggregation of statistics, grouped by channel, across a defined time period. |
| `partnerStatistics.listByDay` | `adtraction.api.partnerStatistics.listByDay` | `read` | Returns the aggregation of statistics, grouped by day, across a defined time period. |
| `partnerStatistics.listByProgram` | `adtraction.api.partnerStatistics.listByProgram` | `read` | Returns the aggregation of statistics, grouped by program, across a defined time period. |
| `partnerTransactions.downloadGclid` | `adtraction.api.partnerTransactions.downloadGclid` | `read` | Returns a CSV file containing all transactions with a gclid (Google Click ID) value tracked in your account during the last 14 days. Can be used to import transactions into Google Ads if you prefer not to use our automated Google Ads integration. |
| `partnerTransactions.list` | `adtraction.api.partnerTransactions.list` | `read` | Events that generate commissions are tracked in your Adtraction account. Lists transactions tracked in your account during a specified time period. |
| `partnerTransactions.listByPayment` | `adtraction.api.partnerTransactions.listByPayment` | `read` | Lists transactions included in a specified payment generated in your Adtraction account. |
| `partnerTransactions.listRecent` | `adtraction.api.partnerTransactions.listRecent` | `read` | Lists the latest transactions tracked in your account where transactionStatus = 1 (approved) or transactionStatus = 2 (pending). |
| `partnerTransactions.listWithGclid` | `adtraction.api.partnerTransactions.listWithGclid` | `read` | Lists transactions with a gclid (Google Click ID) value tracked in your account during a specified time period. |
| `payments.downloadSpecification` | `adtraction.api.payments.downloadSpecification` | `read` | Each payment generated in your Adtraction account will have a specification in PDF format. Downloads a specified payment specification in PDF format. |
| `payments.list` | `adtraction.api.payments.list` | `read` | Commission earned from advertisers on the Adtraction platform will be paid on a monthly basis. Lists payments generated in you Adtraction account. |
| `productFeeds.list` | `adtraction.api.productFeeds.list` | `read` | Retrieves data for all available products for a specified advertiser. Meta data is available in the response header, where count is the number of products available, and feed_lastupdated is the time the advertiser last updated their product feed. |
| `productFeeds.listInfo` | `adtraction.api.productFeeds.listInfo` | `read` | Retrieves information about the products feeds available for a specific advertiser, including number of available products, last updated status and link to download the data file. |
| `products.search` | `adtraction.api.products.search` | `read` | The Adtraction product database holds data such as price, images and links for products sold by advertisers on the Adtraction platform. Searches the Adtraction product database. Meta data is available in the response header, where count is the total number of products found for the specified search query, maxprice is the highest price found, and minprice is the lowest price found. |
| `programCategories.list` | `adtraction.api.programCategories.list` | `read` | All partner programs on the Adtraction platform belong to a specific category, such as Banking & Finance or Family & Kids. Lists all program categories and the number of partner programs currently available in each category. |
| `programs.list` | `adtraction.api.programs.list` | `read` | Each advertiser with Adtraction has its own partner program, which is a partnership where partners send visitors to the advertiser in exchange for commission. Each partner program has rules about what kind of advertising is permitted and what commission is offered. This endpoint is deprecated . |
| `programs.listDirectory` | `adtraction.api.programs.listDirectory` | `read` | List all programs with their associated category. |
| `programs.listNew` | `adtraction.api.programs.listNew` | `read` | Lists partner programs recently added to the Adtraction platform. Programs are normally classified as new for up to 30 days. |
| `programs.search` | `adtraction.api.programs.search` | `read` | Each advertiser on the Adtraction platform has their own partner program, which is a partnership where partners send visitors to the advertiser in exchange for commission. Each partner program has rules about what kind of advertising is permitted and what commission is offered. Retrieves information about partner programs available on the Adtraction platform. |
| `publicProducts.search` | `adtraction.api.publicProducts.search` | `read` | The Adtraction product database holds data such as price, images and links for products sold by advertisers on the Adtraction platform. Searches the Adtraction product database. Meta data is available in the response header, where count is the total number of products found for the specified search query, maxprice is the highest price found, and minprice is the lowest price found. |
| `publicTrackingLinks.create` | `adtraction.api.publicTrackingLinks.create` | `write` | Retrieves an Adtraction tracking link for a specified program and channel. |
| `trackingErrors.list` | `adtraction.api.trackingErrors.list` | `read` | Lists tracking errors that have occurred in your account during the last seven days. Tracking errors older than seven days are automatically deleted and no data is available. |
| `trackingLinks.create` | `adtraction.api.trackingLinks.create` | `write` | Retrieves an Adtraction tracking link for a specified program and channel. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adtraction

## License

Apache-2.0
