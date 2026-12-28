# @corsair-dev/yotpo

Yotpo plugin for Corsair: reviews, questions, photos, loyalty and orders.

## Install

```bash
pnpm add @corsair-dev/yotpo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `collections.addProduct` | `yotpo.api.collections.addProduct` | `write` | Add a product to a collection, by your own product ID. |
| `collections.create` | `yotpo.api.collections.create` | `destructive` | Create a product collection in Yotpo. Yotpo has no way to delete it again. |
| `collections.list` | `yotpo.api.collections.list` | `read` | List the product collections. |
| `collections.listForProduct` | `yotpo.api.collections.listForProduct` | `read` | List the collections a product is in. |
| `collections.listProducts` | `yotpo.api.collections.listProducts` | `read` | List the products in a collection. |
| `collections.removeProduct` | `yotpo.api.collections.removeProduct` | `write` | Take a product out of a collection, by your own product ID. The product stays in the catalog. |
| `collections.update` | `yotpo.api.collections.update` | `write` | Rename a collection. |
| `coupons.deleteAll` | `yotpo.api.coupons.deleteAll` | `destructive` | Delete every coupon code of one coupon action. Customers get none until new ones are uploaded. It works in the background. |
| `coupons.list` | `yotpo.api.coupons.list` | `read` | List the coupon codes that are ready for review request emails. Whoever has a code can use it. |
| `coupons.upload` | `yotpo.api.coupons.upload` | `destructive` | Add up to 1,000 coupon codes that Yotpo gives to customers who write or share a review. The reply counts the codes it did not take. |
| `customers.list` | `yotpo.api.customers.list` | `read` | List the customers Yotpo has for the store, or find one by email, phone number or your own customer ID. A new customer shows up after about a minute. |
| `customers.save` | `yotpo.api.customers.save` | `destructive` | Create a customer, or change the one that has this external_id or email already. Give one of the two: a phone number alone is refused. The API has no way to delete a customer. The account's automations may message the customer. |
| `emails.resubscribe` | `yotpo.api.emails.resubscribe` | `destructive` | Send some kinds of Yotpo emails to these addresses again. People who unsubscribed themselves stay out. Only do this for people who agreed to it. |
| `emails.unsubscribe` | `yotpo.api.emails.unsubscribe` | `destructive` | Stop some kinds of Yotpo emails to these addresses. Yotpo suggests 150 addresses in one call. With validate_data the reply lists the addresses it did not take. |
| `fulfillments.create` | `yotpo.api.fulfillments.create` | `destructive` | Record that items of an order were sent. With the status success, Yotpo can email the customer a review request. To record one without an email, first set custom_properties.suppress_review_request to "true" on its order with orders.update. |
| `fulfillments.get` | `yotpo.api.fulfillments.get` | `read` | Read one fulfillment of an order. |
| `fulfillments.list` | `yotpo.api.fulfillments.list` | `read` | List the fulfillments of an order. |
| `fulfillments.update` | `yotpo.api.fulfillments.update` | `destructive` | Change the status, date or shipment details of a fulfillment. With the status success, Yotpo can email the customer a review request. To record one without an email, first set custom_properties.suppress_review_request to "true" on its order with orders.update. |
| `loyaltyCampaigns.getLimited` | `yotpo.api.loyaltyCampaigns.getLimited` | `read` | Read one points campaign with an end, with the state of its customer list. |
| `loyaltyCampaigns.list` | `yotpo.api.loyaltyCampaigns.list` | `read` | List the ways customers can earn points now. with_status shows how far one customer is, and needs customer_email or customer_id. |
| `loyaltyCampaigns.listLimited` | `yotpo.api.loyaltyCampaigns.listLimited` | `read` | List the points campaigns with an end, such as double points for a weekend. The first page is 0. |
| `loyaltyCustomers.addTags` | `yotpo.api.loyaltyCustomers.addTags` | `write` | Add up to 20 tags to a customer. Tags can decide which campaigns a customer takes part in. Give customer_email or customer_id. |
| `loyaltyCustomers.deleteAnniversary` | `yotpo.api.loyaltyCustomers.deleteAnniversary` | `destructive` | Delete the anniversary of a customer. They no longer get rewards for it. |
| `loyaltyCustomers.get` | `yotpo.api.loyaltyCustomers.get` | `read` | Read a loyalty customer: points, purchases, tier and, if asked for, referral link and history. Give customer_email, customer_id, pos_account_id or phone_number. |
| `loyaltyCustomers.getAnniversary` | `yotpo.api.loyaltyCustomers.getAnniversary` | `read` | Read the anniversary that is stored for a customer. |
| `loyaltyCustomers.listRecent` | `yotpo.api.loyaltyCustomers.listRecent` | `read` | List the loyalty customers that changed in the last 7 days. |
| `loyaltyCustomers.listTags` | `yotpo.api.loyaltyCustomers.listTags` | `read` | List the tags of a customer. Give customer_email or customer_id. |
| `loyaltyCustomers.removeTags` | `yotpo.api.loyaltyCustomers.removeTags` | `write` | Take up to 20 tags off a customer. Tags can decide which campaigns a customer takes part in. Give customer_email or customer_id. |
| `loyaltyCustomers.save` | `yotpo.api.loyaltyCustomers.save` | `destructive` | Create a loyalty customer, or change the one with this email address. opted_in true signs them up for the loyalty program, so only send it when they agreed. null lets the settings of the store decide, which can sign them up. false keeps a new customer out. Yotpo does not say whether it also takes out one who is in already, so look with loyaltyCustomers.get first. tags replaces all their tags. Joining can earn points or rewards. The account's automations may message the customer. |
| `loyaltyCustomers.setAnniversary` | `yotpo.api.loyaltyCustomers.setAnniversary` | `write` | Save an anniversary of a customer, such as the day they joined, over the one that is stored. A campaign can give them points or rewards on that day. |
| `loyaltyCustomers.setBirthday` | `yotpo.api.loyaltyCustomers.setBirthday` | `write` | Save the birthday of a customer, over the one that is stored. Give customer_email or customer_id. A birthday campaign can give them points or rewards on that day. |
| `loyaltyOrders.create` | `yotpo.api.loyaltyOrders.create` | `destructive` | Send an order to the loyalty program. The customer gets points or rewards for it, and a referral can be completed. Amounts are in cents. The order cannot be deleted: loyaltyOrders.refund takes points back. An order whose status is none of those in the settings of the store is accepted, but earns nothing until you send it again with one that is. A person Yotpo does not know becomes a customer. ignore_ip_ua true switches off the fraud checks on referrals. When you give customer, always give its tags, or the stored ones can be cleared. The account's automations may message the customer. |
| `loyaltyOrders.refund` | `yotpo.api.loyaltyOrders.refund` | `destructive` | Record a refund of an order in the loyalty program, so that the customer loses the points for it. No money is paid back here. The amount is in cents. Compare it with the order first: Yotpo does not stop a refund that is larger. id is your own ID for this refund. Use the same one when you try again, because a new one takes the points again. Yotpo works on it in the background. |
| `loyaltyPoints.adjust` | `yotpo.api.loyaltyPoints.adjust` | `destructive` | Add points to a customer, or take them away with a negative number. Give customer_email or customer_id. Points are worth money in the shop. It shows in the history the customer sees unless visible_to_customer is false. Nothing stops the balance from going below zero, so read it first with loyaltyCustomers.get. A second call counts again. A customer who is not in the program is refused. The account's automations may message the customer. |
| `loyaltyPoints.endActionTier` | `yotpo.api.loyaltyPoints.endActionTier` | `destructive` | Take a VIP tier away from a customer who got it through an action. Give customer_email or customer_id. |
| `loyaltyPoints.recordAction` | `yotpo.api.loyaltyPoints.recordAction` | `destructive` | Record that a customer did something, such as filling in a survey. Give customer_email or customer_id. They get the points or rewards of the custom action campaign with this action_name, or reward_points in their place. Yotpo works on it in the background: done means accepted. loyaltyCustomers.get with with_history shows the result. The account's automations may message the customer. |
| `loyaltyPrivacy.anonymizeShopper` | `yotpo.api.loyaltyPrivacy.anonymizeShopper` | `destructive` | Remove the name, email address and phone number of a person from Yotpo Loyalty. It cannot be undone. all_stores true does it in every store of the organization. |
| `loyaltyPrivacy.check` | `yotpo.api.loyaltyPrivacy.check` | `read` | Check whether Yotpo Loyalty has data about an email address. |
| `loyaltyPrivacy.emailShopperData` | `yotpo.api.loyaltyPrivacy.emailShopperData` | `destructive` | Have Yotpo collect the loyalty data of a person and email it as a file to the address of the Loyalty account. The file is not returned here. |
| `loyaltyRewards.approveCancellation` | `yotpo.api.loyaltyRewards.approveCancellation` | `destructive` | Confirm that a redeemed coupon was cancelled, after Yotpo asked for it by webhook. The customer gets the points back. Make sure that the code no longer works in the shop first. |
| `loyaltyRewards.findCode` | `yotpo.api.loyaltyRewards.findCode` | `read` | Find out who redeemed a coupon, by code or third_party_id. |
| `loyaltyRewards.getProductPoints` | `yotpo.api.loyaltyRewards.getProductPoints` | `read` | Work out how many points a product earns at a price in cents. Extra points of VIP tiers are not counted. |
| `loyaltyRewards.getVariantPoints` | `yotpo.api.loyaltyRewards.getVariantPoints` | `read` | Work out how many points each variant of a product earns. Extra points of VIP tiers are not counted. Nothing is saved. |
| `loyaltyRewards.list` | `yotpo.api.loyaltyRewards.list` | `read` | List the rewards customers can get for points. |
| `loyaltyRewards.listIssued` | `yotpo.api.loyaltyRewards.listIssued` | `read` | List coupons that customers got as rewards, by kind and by whether they were used. Whoever has a code can use it. The first page needs discount_type, the next ones page_info in its place. |
| `loyaltyRewards.markUsed` | `yotpo.api.loyaltyRewards.markUsed` | `destructive` | Mark a coupon as used, such as one taken in a store. It cannot be undone and no points come back. delete_code true also tries to delete the code in the shop. When that fails, Yotpo still says it is done, so check there. Take id, reward_text as code, and customer_id from loyaltyRewards.listIssued. |
| `loyaltyRewards.redeem` | `yotpo.api.loyaltyRewards.redeem` | `destructive` | Spend points of a customer on a reward and get its coupon code. The points go at once, unless delay_points_deduction is true: then they go when an order with the code comes in, and the balance can go below zero. It makes a real coupon in the shop, which the API cannot delete. Give one of customer_email, phone_number, pos_account_id or customer_id. A reward that goes into a cart needs the shop's own integration: its token is left out here. The account's automations may message the customer. |
| `loyaltyRewards.uploadCodes` | `yotpo.api.loyaltyRewards.uploadCodes` | `destructive` | Add up to 10,000 coupon codes to a reward. Customers get one each time they redeem it. If one code appears twice or belongs to another reward, none is added. The API cannot take a code out again. |
| `loyaltyTiers.assign` | `yotpo.api.loyaltyTiers.assign` | `destructive` | Put a customer into a VIP tier by hand. AWARD_ENTRY_REWARDS also gives them the rewards for joining it. It lasts until planned_end_at, or without an end when that is null. The customer ID is the yotpo_customer_id from loyaltyCustomers.get. The account's automations may message the customer. |
| `loyaltyTiers.getProgram` | `yotpo.api.loyaltyTiers.getProgram` | `read` | Read the VIP program with its tiers, rules and rewards. loyaltyTiers.assign takes the tier IDs from here. |
| `loyaltyTiers.getProgramStatus` | `yotpo.api.loyaltyTiers.getProgramStatus` | `read` | Read whether the VIP program is active. |
| `loyaltyTiers.list` | `yotpo.api.loyaltyTiers.list` | `read` | List the VIP tiers with what a customer has to do to get in and to stay. |
| `media.importImages` | `yotpo.api.media.importImages` | `destructive` | Import up to 8 pictures by their addresses, each with the name of the person who took it. More than 3 at a time need to be agreed with Yotpo support. They can be shown on the site. Yotpo has no call to delete them. |
| `media.importVideos` | `yotpo.api.media.importVideos` | `destructive` | Import videos by their addresses. They can be shown on the site, and go into the albums and products you name. Yotpo has no call to delete them. It works in the background: media.listVideoErrors shows what failed. |
| `media.list` | `yotpo.api.media.list` | `read` | List photos and videos from customers by where they came from. |
| `media.listAlbums` | `yotpo.api.media.listAlbums` | `read` | List the names and IDs of the custom albums. |
| `media.listForAlbum` | `yotpo.api.media.listForAlbum` | `read` | List the photos and videos of a custom album, by its name. |
| `media.listForProduct` | `yotpo.api.media.listForProduct` | `read` | List the photos and videos chosen for a product. |
| `media.listVideoErrors` | `yotpo.api.media.listVideoErrors` | `read` | List the videos whose import failed, and why. |
| `orders.create` | `yotpo.api.orders.create` | `destructive` | Send an order to Yotpo. Once the order has a fulfillment with the status success, Yotpo can email the customer a review request, unless custom_properties.suppress_review_request is "true". The products in it have to be in the catalog already. An order cannot be deleted. It earns no loyalty points: loyaltyOrders.create does that. |
| `orders.get` | `yotpo.api.orders.get` | `read` | Read one order by its Yotpo ID. |
| `orders.list` | `yotpo.api.orders.list` | `read` | List the orders Yotpo has for the store, with their customers and line items. The dates need a time, such as 2027-01-04T00:00:00Z. |
| `orders.record` | `yotpo.api.orders.record` | `destructive` | Send an order with its customer, products and fulfillments in one go. Products that Yotpo does not know yet are created. Once the order has a fulfillment with the status success, Yotpo can email the customer a review request, unless custom_properties.suppress_review_request is "true". Neither the order nor the products can be deleted. Only set accepts_sms_marketing or accepts_email_marketing to true for a customer who agreed. |
| `orders.update` | `yotpo.api.orders.update` | `destructive` | Change an order in Yotpo. Fields you leave out stay. Once the order has a fulfillment with the status success, Yotpo can email the customer a review request, unless custom_properties.suppress_review_request is "true". Every fulfillment in it needs external_id, status and fulfillment_date. |
| `privacy.check` | `yotpo.api.privacy.check` | `read` | Check whether Yotpo Reviews has data about an email address. Loyalty is not looked at: use loyaltyPrivacy.check. |
| `privacy.emailShopperData` | `yotpo.api.privacy.emailShopperData` | `destructive` | Have Yotpo collect the reviews, questions, orders and photos of a person and email them as a file to the address of the store's Yotpo account. The file is not returned here. Loyalty data is not in it. |
| `privacy.eraseShopper` | `yotpo.api.privacy.eraseShopper` | `destructive` | Erase the personal data of up to 100 people in Yotpo Reviews, for good. About a day later their Loyalty records are made anonymous too. unpublish true also takes their reviews off the site. all_stores true does it in every store of the organization. Wait 5 minutes between calls. |
| `products.create` | `yotpo.api.products.create` | `destructive` | Add a product to the catalog that Yotpo keeps. Yotpo has no way to delete it again, only to mark it as discontinued. An external_id that is in use is refused. It does not add anything to the shop itself. |
| `products.get` | `yotpo.api.products.get` | `read` | Read one product by its Yotpo ID. |
| `products.list` | `yotpo.api.products.list` | `read` | List the products Yotpo has for the store. Filter by your own product IDs to find the Yotpo ID that an update needs. |
| `products.update` | `yotpo.api.products.update` | `destructive` | Change a product in the catalog that Yotpo keeps. Fields you leave out stay. A new group_name makes the product share its reviews with that group, and an empty one takes it out. A product that is discontinued or on the blocklist gets no review requests and leaves the widgets. The shop itself is not changed. |
| `questions.answer` | `yotpo.api.questions.answer` | `destructive` | Answer a question as the store. With public true the answer shows on the product page. With public false Yotpo only emails it to the customer who asked. |
| `questions.archive` | `yotpo.api.questions.archive` | `write` | Take questions off the list of new ones, or put them back with archive false. The site does not change: a question with a public answer keeps showing. Without sync the change runs in the background and a wrong ID is not reported. |
| `questions.count` | `yotpo.api.questions.count` | `read` | Count the questions and answers of a product. |
| `questions.create` | `yotpo.api.questions.create` | `destructive` | Send in a question for a shopper without a confirmation email to them. It can be published on the product page. There is no call to delete it. |
| `questions.createAndEmail` | `yotpo.api.questions.createAndEmail` | `destructive` | Send in a question for a shopper. Yotpo emails them to confirm it. The limit is 100 an hour and 500 a day. |
| `questions.list` | `yotpo.api.questions.list` | `read` | List the questions shoppers asked, with their answers. status_type new gives only the ones without an approved answer. Compare the number of questions with total_questions: Yotpo documents no way to page through them. |
| `questions.listAnswered` | `yotpo.api.questions.listAnswered` | `read` | List the answered questions of a product as the site shows them, newest first. |
| `questions.listForProduct` | `yotpo.api.questions.listForProduct` | `read` | List the questions about a product with their public answers. |
| `referrals.getLink` | `yotpo.api.referrals.getLink` | `write` | Get the referral link of a customer and who they referred. A person Yotpo does not know yet is saved as a new customer. |
| `referrals.listPrograms` | `yotpo.api.referrals.listPrograms` | `read` | List the referral programs with the rewards for both sides. |
| `referrals.sendInvites` | `yotpo.api.referrals.sendInvites` | `destructive` | Email a referral link to friends of a customer, in the name of that customer. Give email or customer_id for the customer. Only use addresses the customer gave for this. |
| `reviewPages.checkSubdomain` | `yotpo.api.reviewPages.checkSubdomain` | `read` | Check whether a yotpo.me subdomain is free. mine means that the store has it. |
| `reviewPages.getUrl` | `yotpo.api.reviewPages.getUrl` | `read` | Get the address of the public review page of a product on reviews.me. |
| `reviews.addImages` | `yotpo.api.reviews.addImages` | `destructive` | Add up to 4 pictures to a review that reviews.create just sent in. Yotpo writes 3 in one place and 4 in another. They can be shown in the shop. |
| `reviews.addMetadata` | `yotpo.api.reviews.addMetadata` | `destructive` | Add details about the order, customer or product to a review. They cannot be removed later. Yotpo works on it in the background: done means accepted, and it takes up to 6 hours to show. |
| `reviews.create` | `yotpo.api.reviews.create` | `destructive` | Send in a review that a real customer wrote, such as one from your own form. Yotpo emails that customer to verify it, and it can be published in the shop. There is no call to delete a review. It is saved as an anonymous reviewer. It returns a token for reviews.addImages. |
| `reviews.get` | `yotpo.api.reviews.get` | `read` | Read one review by its ID, with the reply of the store. |
| `reviews.getFilterValues` | `yotpo.api.reviews.getFilterValues` | `read` | List the values shoppers can filter the reviews of a product by, such as sizes or countries. Name the fields you want, or nothing comes back. |
| `reviews.getMetadata` | `yotpo.api.reviews.getMetadata` | `read` | Read what is stored about the order, customer and product behind a review. |
| `reviews.getMetrics` | `yotpo.api.reviews.getMetrics` | `read` | Read the review scores of the store for the last 30, 90 and 365 days and for all time, each next to the range of similar stores. Yotpo works them out once a day. Percentages run from 0 to 100. |
| `reviews.getSummary` | `yotpo.api.reviews.getSummary` | `read` | Read the summary that Yotpo's AI wrote of the reviews of a product. The fields are empty when there is none, or when the product ID is not known. |
| `reviews.list` | `yotpo.api.reviews.list` | `read` | List the reviews of the store with the email address of each reviewer. Without deleted only published ones come back. The newest can be missing for about an hour. A page holds up to 100, set with count. |
| `reviews.listForUser` | `yotpo.api.reviews.listForUser` | `read` | List the reviews of one person by the reference your own system uses for them. This needs a premium plan of Yotpo. |
| `reviews.listOpportunities` | `yotpo.api.reviews.listOpportunities` | `read` | List what Yotpo suggests to improve the review scores, and what is marked as done. |
| `reviews.markOpportunity` | `yotpo.api.reviews.markOpportunity` | `write` | Mark a suggestion as done or not done. This only records it and turns nothing on. |
| `reviews.setIncentivized` | `yotpo.api.reviews.setIncentivized` | `destructive` | Mark reviews as given in return for a reward, or not. Shoppers see this as a badge. Up to 5,000 reviews in one call. Reviews that were not changed are listed in errors. |
| `reviews.updateMetadata` | `yotpo.api.reviews.updateMetadata` | `destructive` | Change details about the order, customer or product of a review. The old value is lost, and nothing can be removed. Yotpo works on it in the background: done means accepted, and it takes up to 6 hours to show. |
| `segments.get` | `yotpo.api.segments.get` | `read` | Read one customer segment with its size. Deleted and draft segments are returned too, so look at the status. |
| `segments.list` | `yotpo.api.segments.list` | `read` | List the customer segments and imported lists. |
| `storefront.getGalleryItem` | `yotpo.api.storefront.getGalleryItem` | `read` | Read one photo or video of a gallery. |
| `storefront.getProductData` | `yotpo.api.storefront.getProductData` | `read` | Read review data of a product by block, such as topics, countries, custom questions or the AI summary. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.getProductFilters` | `yotpo.api.storefront.getProductFilters` | `read` | List the filters shoppers can use on the reviews of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.getProductRating` | `yotpo.api.storefront.getProductRating` | `read` | Read the average stars and the number of reviews of one product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.getReviewMarkup` | `yotpo.api.storefront.getReviewMarkup` | `read` | Read the reviews of a product as HTML to put into the page, so that search engines and AI crawlers can read them. A product that Yotpo does not know gives HTML without reviews. |
| `storefront.getStarDistribution` | `yotpo.api.storefront.getStarDistribution` | `read` | Read how many published reviews a product has for each number of stars. A product that Yotpo does not know gives zeros. |
| `storefront.listGalleryMedia` | `yotpo.api.storefront.listGalleryMedia` | `read` | List the photos and videos of a gallery on the site, in the order the store set. Give source_album_id for a gallery of its own or external_product_id for a product gallery. |
| `storefront.listProductReviews` | `yotpo.api.storefront.listProductReviews` | `read` | List the published reviews of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.listPromotedForProduct` | `yotpo.api.storefront.listPromotedForProduct` | `read` | List the products that Yotpo shows on the page of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.listPromotedProducts` | `yotpo.api.storefront.listPromotedProducts` | `read` | List the products that Yotpo promotes for the store. This is what shoppers see, up to 3 hours old. |
| `storefront.listRatings` | `yotpo.api.storefront.listRatings` | `read` | List the average stars and the number of reviews of every product, 10 products at most on a page. This is what shoppers see, up to 3 hours old. |
| `storefront.listReviewMedia` | `yotpo.api.storefront.listReviewMedia` | `read` | List the photos and videos that came with the reviews of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.listStoreReviews` | `yotpo.api.storefront.listStoreReviews` | `read` | List every published review of the store, for products and the shop itself. This is what shoppers see, up to 3 hours old. |
| `storefront.listTopics` | `yotpo.api.storefront.listTopics` | `read` | List the topics that reviews of a product mention most. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.listTopProductReviews` | `yotpo.api.storefront.listTopProductReviews` | `read` | List the reviews of a product that Yotpo ranks highest. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.listTopStoreReviews` | `yotpo.api.storefront.listTopStoreReviews` | `read` | List the reviews of the store that Yotpo ranks highest. This is what shoppers see, up to 3 hours old. |
| `storefront.makeRichSnippet` | `yotpo.api.storefront.makeRichSnippet` | `read` | Make the schema.org markup with the stars of a product, for search engines. Nothing is saved. |
| `storefront.searchProductReviews` | `yotpo.api.storefront.searchProductReviews` | `read` | Search the published reviews of a product by text, stars, topic, country or other filters. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error. |
| `storefront.searchStoreReviews` | `yotpo.api.storefront.searchStoreReviews` | `read` | Search all published reviews of the store by text, stars, topic, country or other filters. This is what shoppers see, up to 3 hours old. |
| `syndication.listRetailers` | `yotpo.api.syndication.listRetailers` | `read` | List the retailers that reviews are passed on to, such as Target or Walmart, with their status. |
| `variants.create` | `yotpo.api.variants.create` | `destructive` | Add a variant, such as a colour or size, to a product in the Yotpo catalog. Yotpo has no way to delete it again. |
| `variants.get` | `yotpo.api.variants.get` | `read` | Read one variant of a product. |
| `variants.list` | `yotpo.api.variants.list` | `read` | List the variants of a product. |
| `variants.update` | `yotpo.api.variants.update` | `destructive` | Change a variant in the Yotpo catalog. Fields you leave out stay. A discontinued variant gets no review requests and leaves the widgets. |
| `webhookFilters.create` | `yotpo.api.webhookFilters.create` | `write` | Save a choice of events, such as review_create or swell/points/earned. Yotpo takes a misspelled name without a word, and then nothing is sent. |
| `webhookFilters.delete` | `yotpo.api.webhookFilters.delete` | `destructive` | Delete a saved choice of events. Yotpo refuses it while a subscription uses it. |
| `webhookFilters.get` | `yotpo.api.webhookFilters.get` | `read` | Read one saved choice of events. |
| `webhookFilters.list` | `yotpo.api.webhookFilters.list` | `read` | List the saved choices of events. |
| `webhookFilters.update` | `yotpo.api.webhookFilters.update` | `destructive` | Replace the events of a saved choice. Every subscription that uses it changes at once. Give the whole list. |
| `webhookSubscriptions.create` | `yotpo.api.webhookSubscriptions.create` | `destructive` | Send the events of a filter to a target. When active is true, the real events of the store, with customer data, go there at once. Yotpo does not sign its deliveries. |
| `webhookSubscriptions.delete` | `yotpo.api.webhookSubscriptions.delete` | `destructive` | Stop sending events and delete the webhook subscription. The target and the filter stay. |
| `webhookSubscriptions.get` | `yotpo.api.webhookSubscriptions.get` | `read` | Read one webhook subscription. |
| `webhookSubscriptions.list` | `yotpo.api.webhookSubscriptions.list` | `read` | List what is sent where. |
| `webhookSubscriptions.update` | `yotpo.api.webhookSubscriptions.update` | `destructive` | Pause or start a webhook subscription, or point it to another target or filter. Fields you leave out stay. |
| `webhookTargets.create` | `yotpo.api.webhookTargets.create` | `destructive` | Save an https address that can receive events. Nothing is sent before a subscription uses it. The same address again makes a second one. Yotpo does not sign its deliveries. |
| `webhookTargets.delete` | `yotpo.api.webhookTargets.delete` | `destructive` | Delete an address. Yotpo refuses it while a subscription uses it. |
| `webhookTargets.get` | `yotpo.api.webhookTargets.get` | `read` | Read one address that can receive events. Only its host is shown. |
| `webhookTargets.list` | `yotpo.api.webhookTargets.list` | `read` | List the addresses that can receive events. Only the host of each is shown. |
| `webhookTargets.update` | `yotpo.api.webhookTargets.update` | `destructive` | Change the address. Every subscription that uses it sends its events, with customer data, to the new one at once. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/yotpo

## License

Apache-2.0
