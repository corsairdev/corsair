# @corsair-dev/hyros

Read ad attribution in HYROS: leads and their journeys, sales, calls, orders, carts, subscriptions, sources, ads, ROAS and reports. Record orders, calls and tags, and change ad budgets.

## Install

```bash
pnpm add @corsair-dev/hyros
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `hyros.api.account.get` | `read` | Get the account of this key, with the client accounts an agency can work on. |
| `account.getTrackingScript` | `hyros.api.account.getTrackingScript` | `read` | Get the tracking script to put on a website, for one domain if you like. |
| `account.listDomains` | `hyros.api.account.listDomains` | `read` | List the domains HYROS tracks. |
| `adAccounts.list` | `hyros.api.adAccounts.list` | `read` | List the ad accounts connected to HYROS. |
| `ads.getOnPlatform` | `hyros.api.ads.getOnPlatform` | `read` | Read the status and daily budget of Meta ad sets from Meta itself. |
| `ads.list` | `hyros.api.ads.list` | `read` | List ads with their sources. |
| `ads.updateOnPlatform` | `hyros.api.ads.updateOnPlatform` | `destructive` | Turn Meta ad sets on or off and set their daily budget, which changes what you spend. Up to 50 at once. HYROS passes this on to Meta and does not say whether Meta did it: check with ads.getOnPlatform. Meta takes one change per ad set every 30 seconds. |
| `attribution.getAdAccountReport` | `hyros.api.attribution.getAdAccountReport` | `read` | Get the attribution report of whole ad accounts. |
| `attribution.getAdReport` | `hyros.api.attribution.getAdReport` | `read` | Get the attribution report of ads, ad sets, campaigns or keywords, by their ids. |
| `attribution.getConversionPaths` | `hyros.api.attribution.getConversionPaths` | `read` | List the paths of sources that led to a sale, call or lead, with how often each was taken. |
| `attribution.getMarginalCac` | `hyros.api.attribution.getMarginalCac` | `read` | Get what each further customer costs as the spend of an ad, campaign or account grows. |
| `attribution.getRoas` | `hyros.api.attribution.getRoas` | `read` | Get the return on ad spend of one ad, ad set, campaign or account. |
| `calls.countBySource` | `hyros.api.calls.countBySource` | `read` | Count calls by the tag of their first or last source. |
| `calls.create` | `hyros.api.calls.create` | `destructive` | Record a sales call, and the lead when there is none. A call with the same externalId is changed instead. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. If the account sends conversions to Meta, Google or another ad platform, this can count as one there. HYROS does not say that a refund or delete takes it back. |
| `calls.delete` | `hyros.api.calls.delete` | `destructive` | Delete a call from HYROS. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `calls.list` | `hyros.api.calls.list` | `read` | List sales calls, or find them by id, email, lead, tag, stage or date. |
| `calls.update` | `hyros.api.calls.update` | `destructive` | Give up to 50 calls the same name, and a state or qualification. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `carts.create` | `hyros.api.carts.create` | `write` | Record a cart, and the lead when there is none. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `carts.list` | `hyros.api.carts.list` | `read` | List carts, or find them by email or lead. |
| `carts.update` | `hyros.api.carts.update` | `write` | Change the items of a cart, or add some. Items you do not send stay. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `clicks.create` | `hyros.api.clicks.create` | `destructive` | Record a click, and a lead when you give an email. It counts in attribution, and nothing here can delete it. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. If the account sends conversions to Meta, Google or another ad platform, this can count as one there. HYROS does not say that a refund or delete takes it back. |
| `customCosts.create` | `hyros.api.customCosts.create` | `write` | Add a cost to sources, once or for each day. Profit and ROAS in reports include it. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `customCosts.delete` | `hyros.api.customCosts.delete` | `destructive` | Delete a cost that was added by hand. |
| `customCosts.list` | `hyros.api.customCosts.list` | `read` | List the costs that were added by hand. |
| `customCosts.replace` | `hyros.api.customCosts.replace` | `destructive` | Replace a cost. Send every field, because one you leave out is cleared. |
| `keywords.list` | `hyros.api.keywords.list` | `read` | List the keywords of a Google ad group. |
| `leads.addSaleTags` | `hyros.api.leads.addSaleTags` | `destructive` | Add sale tags, which start with $, to up to 50 leads by id and 50 by email. A tag that belongs to a product records a sale for each lead that did not have it yet. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. If the account sends conversions to Meta, Google or another ad platform, this can count as one there. HYROS does not say that a refund or delete takes it back. |
| `leads.addTags` | `hyros.api.leads.addTags` | `write` | Add action or source tags to up to 50 leads by id and 50 by email. An action tag a lead has already gets the date you give. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `leads.countBy` | `hyros.api.leads.countBy` | `read` | Count leads by tag, stage or another attribute. |
| `leads.create` | `hyros.api.leads.create` | `destructive` | Create a lead, or change the one with this email. For a lead that exists, phoneNumbers takes the place of the numbers there, and leaving it out deletes them all: use leads.update for those. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. If the account sends conversions to Meta, Google or another ad platform, this can count as one there. HYROS does not say that a refund or delete takes it back. |
| `leads.delete` | `hyros.api.leads.delete` | `destructive` | Delete a lead with its personal data, sales and tracking, and cancel its subscriptions in HYROS. Its email and phone numbers are blocked, so the lead cannot be recorded again. The block can be lifted only in the HYROS app. |
| `leads.getJourneys` | `hyros.api.leads.getJourneys` | `read` | Get what leads did before they bought: sources, clicks, sales, calls and carts. Ask for journey in fields to see each step. |
| `leads.list` | `hyros.api.leads.list` | `read` | List leads, or find them by id, email, phone, tag, stage or date. |
| `leads.listClicks` | `hyros.api.leads.listClicks` | `read` | List the clicks of leads. |
| `leads.setAdConsent` | `hyros.api.leads.setAdConsent` | `destructive` | Record whether a lead lets their data be used to optimize ads. Record only what the person said. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `leads.setIdentity` | `hyros.api.leads.setIdentity` | `destructive` | Give a lead another email, or name the lead it came from with parentEmail. A link to an origin lead cannot be replaced. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `leads.update` | `hyros.api.leads.update` | `write` | Change a lead: names, tags, stages, and phone numbers, which are added. Tags that start with $ record a sale, so leads.addSaleTags adds those. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `orders.create` | `hyros.api.orders.create` | `destructive` | Record an order with its items, and the lead when there is none. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. If the account sends conversions to Meta, Google or another ad platform, this can count as one there. HYROS does not say that a refund or delete takes it back. Give an orderId: without one, nothing ties a repeat to the first order and it counts twice. |
| `orders.refund` | `hyros.api.orders.refund` | `destructive` | Record a refund of an order, in full or of refundedAmount. The income of the lead changes; costs, taxes and shipping stay. Of an item paid in installments only the latest one is refunded. No money moves. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `orders.update` | `hyros.api.orders.update` | `destructive` | Replace the items of an order. The sales it had are deleted and made again from the items you send, so send all of them. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. If the account sends conversions to Meta, Google or another ad platform, this can count as one there. HYROS does not say that a refund or delete takes it back. |
| `products.create` | `hyros.api.products.create` | `write` | Create a product with its price. Its tag is made from the name. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `products.delete` | `hyros.api.products.delete` | `destructive` | Delete a product. |
| `products.list` | `hyros.api.products.list` | `read` | List products, or find them by name, tag or category. |
| `products.setCostForAllSales` | `hyros.api.products.setCostForAllSales` | `destructive` | Set the cost of a product and apply it to the sales already made. Their profit and ROAS change. |
| `products.update` | `hyros.api.products.update` | `write` | Change a product. What you leave out stays. A new cost counts for new sales only. |
| `reports.generate` | `hyros.api.reports.generate` | `read` | Start a report by source, ad, country, device, journey, cohort or product. reports.get reads it with the id in the reply. |
| `reports.get` | `hyros.api.reports.get` | `read` | Read a report. Ask again while its status is IN_PROGRESS. totalRows is the size of the whole report: use pageOffset for more. |
| `requests.get` | `hyros.api.requests.get` | `read` | Ask whether a change was made: PENDING, PROCESSED with its result, or FAILED. HYROS keeps this for 2 hours. PENDING is no reason to send the change again. |
| `sales.countBySource` | `hyros.api.sales.countBySource` | `read` | Count sales by the tag of their first or last source. |
| `sales.delete` | `hyros.api.sales.delete` | `destructive` | Delete a sale from HYROS. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `sales.list` | `hyros.api.sales.list` | `read` | List sales, or find them by id, email, lead, product tag, source tag or date. |
| `sales.update` | `hyros.api.sales.update` | `destructive` | Mark up to 50 sales as recurring or refunded. Without refundedAmount HYROS does not say how much it records. No money moves. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `sources.create` | `hyros.api.sources.create` | `write` | Create a traffic source, for a link or for an ad of Google, Meta, TikTok, Snapchat or LinkedIn. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `sources.delete` | `hyros.api.sources.delete` | `destructive` | Delete a source. It no longer shows up in attribution. |
| `sources.list` | `hyros.api.sources.list` | `read` | List traffic sources, or find them by name, tag or ad. |
| `sources.update` | `hyros.api.sources.update` | `destructive` | Change a source. What you leave out stays. HYROS then assigns the sales of the source again, so past reports change. |
| `stages.list` | `hyros.api.stages.list` | `read` | List the stages a lead can have. |
| `subscriptions.create` | `hyros.api.subscriptions.create` | `write` | Record a subscription, and the lead when there is none. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `subscriptions.list` | `hyros.api.subscriptions.list` | `read` | List subscriptions, or find them by id, email, lead, product tag, state or date. |
| `subscriptions.update` | `hyros.api.subscriptions.update` | `destructive` | Change the status, dates or price of up to 50 subscriptions in HYROS, all to the same values. The change is made later: ask requests.get for the request_id in the reply, and never send it twice. |
| `tags.count` | `hyros.api.tags.count` | `read` | List tags with how many leads have each. |
| `urlRules.create` | `hyros.api.urlRules.create` | `destructive` | Create a rule that tags visits by words in the address. It works at once unless isEnabled is false. A tag that starts with $ makes it record sales. |
| `urlRules.delete` | `hyros.api.urlRules.delete` | `destructive` | Delete a rule, so that it tags no more visits. |
| `urlRules.get` | `hyros.api.urlRules.get` | `read` | Get one rule that tags visits. |
| `urlRules.list` | `hyros.api.urlRules.list` | `read` | List the rules that tag visits by words in the address. |
| `urlRules.update` | `hyros.api.urlRules.update` | `destructive` | Change a rule that tags visits, or pause it with isEnabled false. What you leave out stays. A list you send takes the place of the one there. An empty list clears it, except wordsToMatch and sourceRuleTypes, which cannot be empty. |
| `webhooks.create` | `hyros.api.webhooks.create` | `destructive` | Send events, with details of leads and sales, to an address. The signing key is returned only here. |
| `webhooks.delete` | `hyros.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.list` | `hyros.api.webhooks.list` | `read` | List webhooks. Of each address only the server is shown. |

## Auth

In HYROS, open Settings, then API, and create a key with the roles you need. An agency can also fill in the account ID of one client, and every call then works on that account.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hyros

## License

Apache-2.0
