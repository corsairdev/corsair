# @corsair-dev/reloadly

Manage Reloadly airtime top-ups, gift card catalogues and orders, and utility payments.

## Install

```bash
pnpm add @corsair-dev/reloadly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `airtime.detectOperator` | `reloadly.api.airtime.detectOperator` | `read` | Retrieve the details of a mobile number by making a request using the mobile number and the ISO code of the country where it is registered. |
| `airtime.getBalance` | `reloadly.api.airtime.getBalance` | `read` | Retrieve the details of your account's balance. |
| `airtime.getCommission` | `reloadly.api.airtime.getCommission` | `read` | Retrieve the details of a discount being offered by an operator by making a request with the operator's identification number. |
| `airtime.getCountry` | `reloadly.api.airtime.getCountry` | `read` | Retrieve the details of a country by making a request with its ISO code. |
| `airtime.getFxRate` | `reloadly.api.airtime.getFxRate` | `read` | Retrieve the foreign exchange rate details of an operator by making a request with its identification number. |
| `airtime.getNumberPortability` | `reloadly.api.airtime.getNumberPortability` | `destructive` | The GET method receives the mobile number and the given ISO code of the country where the mobile number is registered as path parameters to make this request. A developer may make use of the GET method when retrieving the details of a number under the following circumstances &#9679; &nbsp; The number details to be retrieved need to be cached. &#9679; &nbsp; The number details to be retrieved are not sensitive - this is determined by the use case involved. &#9679; &nbsp; Details for a single mobile number are required. |
| `airtime.getOperator` | `reloadly.api.airtime.getOperator` | `read` | Retrieve the details of an operator by making a request with its identification number. |
| `airtime.getPromotion` | `reloadly.api.airtime.getPromotion` | `read` | Retrieve the details of a promotion by making a request with its identification number. |
| `airtime.getTopupStatus` | `reloadly.api.airtime.getTopupStatus` | `read` | Retrieve the real-time status of a top-up by making a request with its identification number. |
| `airtime.getTransaction` | `reloadly.api.airtime.getTransaction` | `read` | Retrieve the details of a top-up transaction by making a request with its identification number. |
| `airtime.listCommissions` | `reloadly.api.airtime.listCommissions` | `read` | Retrieve the details of every discount being issued by all the airtime and data operators available on Reloadly. |
| `airtime.listCountries` | `reloadly.api.airtime.listCountries` | `read` | Retrieve the details of every country where a top-up can be made. |
| `airtime.listOperators` | `reloadly.api.airtime.listOperators` | `read` | Retrieve the details of every operator that can be used to send or receive a top-up. |
| `airtime.listOperatorsForCountry` | `reloadly.api.airtime.listOperatorsForCountry` | `read` | Retrieve the details of all the operators within a particular country by making a request with the country's ISO code. |
| `airtime.listPromotions` | `reloadly.api.airtime.listPromotions` | `read` | Retrieve the details of every promotion being issued by any operator available on Reloadly. |
| `airtime.listPromotionsForCountry` | `reloadly.api.airtime.listPromotionsForCountry` | `read` | Retrieve the details of every promotion going on in a country by making a request with its ISO code. |
| `airtime.listPromotionsForOperator` | `reloadly.api.airtime.listPromotionsForOperator` | `read` | Retrieve the details of every promotion being ofered by an operator by making a request with the operator's identification number. |
| `airtime.listTransactions` | `reloadly.api.airtime.listTransactions` | `read` | Retrieve the details of every top-up transaction carried out on your Reloadly account. |
| `airtime.lookupNumberPortability` | `reloadly.api.airtime.lookupNumberPortability` | `destructive` | The POST method receives the mobile number and the given ISO code of the country where the mobile number is registered as body parameters to make this request. A developer may make use of the POST method when retrieving the details of a number under the following conditions &#9679; &nbsp; The number details to be retrieved are not to be stored or cached. &#9679; &nbsp; The number details to be retrieved are sensitive and need to be protected. &#9679; &nbsp; Details for multiple mobile numbers are required. |
| `airtime.sendTopup` | `reloadly.api.airtime.sendTopup` | `destructive` | Recharge a mobile number with airtime or data by making a request with its operator details. |
| `airtime.sendTopupAsync` | `reloadly.api.airtime.sendTopupAsync` | `destructive` | This endpoint helps users by returning a transactionId for every top-up transaction made. This ID can then be used to requery the transaction and get its real-time status. This guide provides more information on how to work with async top-ups. |
| `giftCards.createOrder` | `reloadly.api.giftCards.createOrder` | `destructive` | Order a gift card product by making a request with its details. |
| `giftCards.getBalance` | `reloadly.api.giftCards.getBalance` | `read` | Retrieve the details of your account's balance. |
| `giftCards.getCountry` | `reloadly.api.giftCards.getCountry` | `read` | Retrieve the details of a country by making a request with its ISO code. |
| `giftCards.getDiscount` | `reloadly.api.giftCards.getDiscount` | `read` | Retrieve the discount details of a giftcard product by making a request with the product's identification number. |
| `giftCards.getFxRate` | `reloadly.api.giftCards.getFxRate` | `read` | Retrieve the foreign exchange rate details of a product by making a request with its product ID. |
| `giftCards.getProduct` | `reloadly.api.giftCards.getProduct` | `read` | Retrieve the details of a giftcard product by making a request with the gift card product's identification number. |
| `giftCards.getRedeemInstructions` | `reloadly.api.giftCards.getRedeemInstructions` | `read` | Retrieve the redeem instruction details of a gift card product by making a request with its product ID. |
| `giftCards.getTransaction` | `reloadly.api.giftCards.getTransaction` | `read` | Retrieve information on a gift card transaction by making a request with its transaction identification number. |
| `giftCards.listCategories` | `reloadly.api.giftCards.listCategories` | `read` | Retrieve the details of every gift card category. |
| `giftCards.listCountries` | `reloadly.api.giftCards.listCountries` | `read` | Retrieve the details of every country where a gift card order can be made. |
| `giftCards.listDiscounts` | `reloadly.api.giftCards.listDiscounts` | `read` | Retrieve the details of all available discounts on gift card products that can be purchased on Reloadly. |
| `giftCards.listProducts` | `reloadly.api.giftCards.listProducts` | `read` | Retrieve the details of every gift card product that can be purchased on Reloadly. Note that a gift card product may have one or more brands attached to it. For example, an Amazon gift card product may have Amazon UK and Amazon US as two brands attached to the Amazon product. |
| `giftCards.listProductsForCountry` | `reloadly.api.giftCards.listProductsForCountry` | `read` | Retrieve the details of every giftcard product available to a country by making a request with the country's ISO code. |
| `giftCards.listRedeemInstructions` | `reloadly.api.giftCards.listRedeemInstructions` | `read` | Retrieve the redeem instruction details of every gift card product that can be purchased via Reloadly. |
| `giftCards.listTransactions` | `reloadly.api.giftCards.listTransactions` | `read` | Retrieve information on all gift card transactions made on an account. |
| `utilities.getBalance` | `reloadly.api.utilities.getBalance` | `read` | Retrieve the details of your account's balance. |
| `utilities.getTransaction` | `reloadly.api.utilities.getTransaction` | `read` | Retrieve the details of a utility payment by making a request with the payment's identification number. |
| `utilities.listBillers` | `reloadly.api.utilities.listBillers` | `read` | Retrieve the details of every utility payment service / biller you can access via Reloadly. |
| `utilities.listTransactions` | `reloadly.api.utilities.listTransactions` | `read` | Retrieve information on all utility payment transactions made on your account. Results can be paginated for your convenience. |
| `utilities.payBill` | `reloadly.api.utilities.payBill` | `destructive` | Make a utility payment with a biller. A payment is synonymous to a transaction. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/reloadly

## License

Apache-2.0
