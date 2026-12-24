# @corsair-dev/fourthwall

Manage products, orders, promotions, donations, giveaways, memberships and posts in a Fourthwall shop, and get signed events.

## Install

```bash
pnpm add @corsair-dev/fourthwall
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `carts.create` | `fourthwall.api.carts.create` | `write` | Create a cart with items. The shopper pays at /cart/checkout?cartId= and the cart ID, on your shop domain. |
| `carts.get` | `fourthwall.api.carts.get` | `read` | Read a cart by its ID. |
| `collections.create` | `fourthwall.api.collections.create` | `write` | Create a collection, with products if you give their IDs. |
| `collections.get` | `fourthwall.api.collections.get` | `read` | Read a collection by its ID or slug. |
| `collections.list` | `fourthwall.api.collections.list` | `read` | List collections. The first page is 0. Raise page until it reaches totalPages. |
| `collections.listProducts` | `fourthwall.api.collections.listProducts` | `read` | List the products in a collection. The first page is 0. Raise page until it reaches totalPages. |
| `collections.setAvailability` | `fourthwall.api.collections.setAvailability` | `destructive` | Show or hide a collection in the shop. |
| `collections.setProducts` | `fourthwall.api.collections.setProducts` | `destructive` | Replace all the products in a collection. Products left out are removed from it. |
| `collections.update` | `fourthwall.api.collections.update` | `write` | Edit the name or description of a collection. Use collections.setProducts for its products. |
| `customizations.create` | `fourthwall.api.customizations.create` | `write` | Put your artwork on a blank product and get preview images. Upload the artwork with media.uploadImage. Pass the ID to products.create. Fourthwall allows 5 of these a minute. |
| `dns.get` | `fourthwall.api.dns.get` | `read` | Read the saved status of the DNS records for the shop domain. |
| `dns.validate` | `fourthwall.api.dns.validate` | `write` | Check the DNS records of the shop domain now and save their status. Fourthwall allows 20 of these a minute. |
| `donations.get` | `fourthwall.api.donations.get` | `read` | Read one donation. |
| `donations.list` | `fourthwall.api.donations.list` | `read` | List donations. The first page is 0. Raise page until it reaches totalPages. |
| `externalOrders.cancel` | `fourthwall.api.externalOrders.cancel` | `destructive` | Cancel an order from another marketplace and its shipments. This does not refund the buyer: do that on the marketplace. |
| `externalOrders.create` | `fourthwall.api.externalOrders.create` | `destructive` | Have Fourthwall make and ship an order that was paid on another marketplace. You are charged the production and shipping costs. Check them with externalOrders.preview first. |
| `externalOrders.get` | `fourthwall.api.externalOrders.get` | `read` | Read an order from another marketplace, by the name of the marketplace and its order ID. |
| `externalOrders.list` | `fourthwall.api.externalOrders.list` | `read` | List orders that were paid on another marketplace. The first page is 0. Raise page until it reaches totalPages. |
| `externalOrders.preview` | `fourthwall.api.externalOrders.preview` | `read` | Check that Fourthwall can make and ship an order from another marketplace, and what it will cost. |
| `externalOrders.previewCancel` | `fourthwall.api.externalOrders.previewCancel` | `read` | Check whether an order from another marketplace can still be cancelled, and which shipments that affects. |
| `fulfillments.create` | `fourthwall.api.fulfillments.create` | `destructive` | Mark items you ship yourself as sent, with a tracking number. The buyer is told. |
| `gifting.createCheckout` | `fourthwall.api.gifting.createCheckout` | `write` | Create a checkout link for gifting a product to a live chat. Nothing is charged until someone pays. |
| `gifting.finishDraw` | `fourthwall.api.gifting.finishDraw` | `destructive` | End a gift draw and pick the winners from the participants. The winners get their gifts. |
| `gifting.getConfig` | `fourthwall.api.gifting.getConfig` | `read` | Read the rules for gifting products to a live chat. |
| `gifting.getDraw` | `fourthwall.api.gifting.getDraw` | `read` | Read a gift draw with its winners. |
| `gifting.getPurchase` | `fourthwall.api.gifting.getPurchase` | `read` | Read one gift purchase. Fourthwall allows this only with an API user, not with a sign-in. |
| `gifting.setConfig` | `fourthwall.api.gifting.setConfig` | `destructive` | Replace the rules for gifting products to a live chat: on or off, entry time, shipping and products. Viewers see the change right away. |
| `giveawayLinks.create` | `fourthwall.api.giveawayLinks.create` | `destructive` | Create links that each give one product away for free. The shop pays when a link is claimed. |
| `giveawayLinks.get` | `fourthwall.api.giveawayLinks.get` | `read` | Read a package with its giveaway links. Anyone with a link can claim the product. |
| `giveawayLinks.list` | `fourthwall.api.giveawayLinks.list` | `read` | List the packages of giveaway links. |
| `giveaways.create` | `fourthwall.api.giveaways.create` | `destructive` | Start a giveaway of a product. The shop pays for the prizes. |
| `giveaways.disableCheckoutOffer` | `fourthwall.api.giveaways.disableCheckoutOffer` | `destructive` | Turn off the giveaway offer at checkout. |
| `giveaways.finish` | `fourthwall.api.giveaways.finish` | `destructive` | End a giveaway and pick the winners from the participants. |
| `giveaways.setCheckoutOffer` | `fourthwall.api.giveaways.setCheckoutOffer` | `destructive` | Create or replace the giveaway offer that buyers see at checkout. |
| `mailingList.list` | `fourthwall.api.mailingList.list` | `read` | List the people who joined the mailing list. The first page is 0. Raise page until it reaches totalPages. |
| `media.uploadImage` | `fourthwall.api.media.uploadImage` | `write` | Add a PNG or JPEG of up to 25 MB to the media library. Use its id as artwork in customizations.create and products.create, or its uri as the url in products.addImages. Fourthwall allows 20 of these a minute. |
| `members.get` | `fourthwall.api.members.get` | `read` | Read one member with their membership. |
| `members.list` | `fourthwall.api.members.list` | `read` | List members, filtered by tier, interval or state. Raise page to read more. |
| `members.setAnalyticsTags` | `fourthwall.api.members.setAnalyticsTags` | `write` | Set the analytics tags of a member. |
| `orders.get` | `fourthwall.api.orders.get` | `read` | Read one order with its items, amounts and shipping. |
| `orders.getByFriendlyId` | `fourthwall.api.orders.getByFriendlyId` | `read` | Read an order by the short ID the buyer sees. |
| `orders.list` | `fourthwall.api.orders.list` | `read` | List orders, filtered by status, email or date. The first page is 0. Raise page until it reaches totalPages. |
| `orders.markDownloaded` | `fourthwall.api.orders.markDownloaded` | `destructive` | Mark the files of a digital order as downloaded. If the order has no file and you give defaultFileUrl, the buyer gets that file. |
| `orders.markDownloadedByFriendlyId` | `fourthwall.api.orders.markDownloadedByFriendlyId` | `destructive` | Mark the files of a digital order as downloaded, by the short ID the buyer sees. If it has no file and you give defaultFileUrl, the buyer gets that file. |
| `posts.createAudio` | `fourthwall.api.posts.createAudio` | `destructive` | Publish an audio post for members, now or at liveAt. With notifications enabled, members get an email. |
| `posts.createImage` | `fourthwall.api.posts.createImage` | `destructive` | Publish an image post for members, now or at liveAt. With notifications enabled, members get an email. |
| `posts.createPoll` | `fourthwall.api.posts.createPoll` | `destructive` | Publish a poll for members, now or at liveAt. With notifications enabled, members get an email. |
| `posts.createText` | `fourthwall.api.posts.createText` | `destructive` | Publish a text post for members, now or at liveAt. With notifications enabled, members get an email. |
| `posts.createVideo` | `fourthwall.api.posts.createVideo` | `destructive` | Publish a video post for members, now or at liveAt. With notifications enabled, members get an email. |
| `posts.createVideoEmbed` | `fourthwall.api.posts.createVideoEmbed` | `destructive` | Publish a post with a video from another site for members, now or at liveAt. With notifications enabled, members get an email. |
| `posts.delete` | `fourthwall.api.posts.delete` | `destructive` | Delete a membership post. |
| `posts.draftAudio` | `fourthwall.api.posts.draftAudio` | `write` | Save an audio post as a draft that only you can see. |
| `posts.draftImage` | `fourthwall.api.posts.draftImage` | `write` | Save an image post as a draft that only you can see. |
| `posts.draftPoll` | `fourthwall.api.posts.draftPoll` | `write` | Save a poll as a draft that only you can see. |
| `posts.draftText` | `fourthwall.api.posts.draftText` | `write` | Save a text post as a draft that only you can see. |
| `posts.draftVideo` | `fourthwall.api.posts.draftVideo` | `write` | Save a video post as a draft that only you can see. |
| `posts.draftVideoEmbed` | `fourthwall.api.posts.draftVideoEmbed` | `write` | Save a post with a video from another site as a draft that only you can see. |
| `posts.get` | `fourthwall.api.posts.get` | `read` | Read one membership post. |
| `posts.list` | `fourthwall.api.posts.list` | `read` | List membership posts by state: drafts, scheduled or published. Raise page to read more. |
| `posts.pin` | `fourthwall.api.posts.pin` | `write` | Pin a post to the top of the feed. |
| `posts.unpin` | `fourthwall.api.posts.unpin` | `write` | Unpin a post. |
| `posts.updateAudio` | `fourthwall.api.posts.updateAudio` | `destructive` | Replace an audio post. This can publish it, change who can see it and email members. |
| `posts.updateImage` | `fourthwall.api.posts.updateImage` | `destructive` | Replace an image post. This can publish it, change who can see it and email members. |
| `posts.updatePoll` | `fourthwall.api.posts.updatePoll` | `destructive` | Replace a poll. This can publish it, change who can see it and email members. |
| `posts.updateText` | `fourthwall.api.posts.updateText` | `destructive` | Replace a text post. This can publish it, change who can see it and email members. |
| `posts.updateVideo` | `fourthwall.api.posts.updateVideo` | `destructive` | Replace a video post. This can publish it, change who can see it and email members. |
| `posts.updateVideoEmbed` | `fourthwall.api.posts.updateVideoEmbed` | `destructive` | Replace a post with a video from another site. This can publish it, change who can see it and email members. |
| `posts.uploadImage` | `fourthwall.api.posts.uploadImage` | `write` | Upload an image of up to 15 MB for a membership post, tier or series. Pass the id as imageResourceId or in imageResources. |
| `postSeries.create` | `fourthwall.api.postSeries.create` | `write` | Create a series of video or audio posts. |
| `postSeries.delete` | `fourthwall.api.postSeries.delete` | `destructive` | Delete a series. Its posts stay. |
| `postSeries.get` | `fourthwall.api.postSeries.get` | `read` | Read one series. |
| `postSeries.list` | `fourthwall.api.postSeries.list` | `read` | List series of video or audio posts. Raise page to read more. |
| `postSeries.update` | `fourthwall.api.postSeries.update` | `destructive` | Replace the title, text, images and posts of a series. Posts left out are removed from it. |
| `postTags.create` | `fourthwall.api.postTags.create` | `write` | Create a post tag. |
| `postTags.delete` | `fourthwall.api.postTags.delete` | `destructive` | Delete a post tag and remove it from its posts. |
| `postTags.get` | `fourthwall.api.postTags.get` | `read` | Read one post tag. |
| `postTags.list` | `fourthwall.api.postTags.list` | `read` | List the tags of membership posts. Raise page to read more. |
| `postTags.setPosts` | `fourthwall.api.postTags.setPosts` | `destructive` | Set which posts have a tag. Send the full list: Fourthwall does not say what happens to posts you leave out. |
| `postTags.update` | `fourthwall.api.postTags.update` | `write` | Rename a post tag. |
| `products.addDigitalFile` | `fourthwall.api.products.addDigitalFile` | `destructive` | Add a file of up to 25 MB to a digital product. Buyers can download it, and a downloaded file cannot be taken back. |
| `products.addImages` | `fourthwall.api.products.addImages` | `write` | Add images from the media library to a product. Upload them first with media.uploadImage. Buyers see them if the product is on sale. |
| `products.archive` | `fourthwall.api.products.archive` | `destructive` | Archive a product. It leaves the shop and cannot be brought back. |
| `products.create` | `fourthwall.api.products.create` | `write` | Create a hidden product. A design product prints your artwork on a template, a digital product sells files, and a customization product uses a sketch from customizations.create. Fourthwall allows 5 of these a minute. Publish it with products.setState. |
| `products.createAndPublish` | `fourthwall.api.products.createAndPublish` | `destructive` | Create a product and put it on sale in the shop right away. A design product prints your artwork on a template, a digital product sells files, and a customization product uses a sketch from customizations.create. Fourthwall allows 5 of these a minute. |
| `products.get` | `fourthwall.api.products.get` | `read` | Read one product with its variants, images and prices. |
| `products.getInventory` | `fourthwall.api.products.getInventory` | `read` | Read the stock of each variant of a product. |
| `products.list` | `fourthwall.api.products.list` | `read` | List products, with their variants and prices. The first page is 0. Raise page until it reaches totalPages. |
| `products.removeDigitalFile` | `fourthwall.api.products.removeDigitalFile` | `destructive` | Remove a file from a digital product, so buyers can no longer download it. |
| `products.removeImages` | `fourthwall.api.products.removeImages` | `destructive` | Remove images from a product by their URLs. |
| `products.setAvailability` | `fourthwall.api.products.setAvailability` | `destructive` | Mark a product as available or sold out. Buyers see this right away. |
| `products.setState` | `fourthwall.api.products.setState` | `destructive` | Put a product on sale in the shop with PUBLIC, or take it off with HIDDEN. |
| `productTemplates.get` | `fourthwall.api.productTemplates.get` | `read` | Read a blank product: colors, sizes, prices and the regions you can print on. |
| `productTemplates.list` | `fourthwall.api.productTemplates.list` | `read` | List the blank products you can print on, 25 a page. The first page is 1. |
| `productTemplates.listByCategory` | `fourthwall.api.productTemplates.listByCategory` | `read` | List the blank products in a category, 25 a page. "Apparel" also matches "Apparel/T-Shirts". The first page is 1. |
| `productTemplates.search` | `fourthwall.api.productTemplates.search` | `read` | Find blank products by name, brand, size, color or production method, 25 a page. The first page is 1. |
| `productTemplates.searchFamilies` | `fourthwall.api.productTemplates.searchFamilies` | `read` | Find blank products, with the production methods of one item grouped together. The first page is 1. |
| `promotions.create` | `fourthwall.api.promotions.create` | `destructive` | Create a discount for the shop or for memberships, with one code or several. Buyers can use it right away. |
| `promotions.get` | `fourthwall.api.promotions.get` | `read` | Read one promotion. |
| `promotions.list` | `fourthwall.api.promotions.list` | `read` | List promotions, or find some by their codes. The first page is 0. Raise page until it reaches totalPages. |
| `promotions.update` | `fourthwall.api.promotions.update` | `destructive` | Change the limits, minimum order or products of a promotion, or start and end it with status. Fields left out keep their values. |
| `reports.get` | `fourthwall.api.reports.get` | `read` | Read an analytics report for a date range. |
| `reports.list` | `fourthwall.api.reports.list` | `read` | List the analytics reports, with their columns and time steps. |
| `samples.createCheckout` | `fourthwall.api.samples.createCheckout` | `destructive` | Create a checkout for product samples that uses the sample credit of the shop. |
| `samples.getBalance` | `fourthwall.api.samples.getBalance` | `read` | Read how much sample credit the shop has left. |
| `shop.get` | `fourthwall.api.shop.get` | `read` | Read the connected shop: name, domain and status. |
| `shop.getContactInfo` | `fourthwall.api.shop.getContactInfo` | `read` | Read the contact details of the shop. |
| `shop.getProSubscription` | `fourthwall.api.shop.getProSubscription` | `read` | Read the Fourthwall Pro plan of the shop and how much of its limits is used. |
| `shop.getPublicToken` | `fourthwall.api.shop.getPublicToken` | `write` | Get the public storefront token of the shop, or create one if there is none. It is meant for use in a browser. |
| `streaming.end` | `fourthwall.api.streaming.end` | `destructive` | Mark the shop as no longer live on a streaming service, which turns off live features for viewers. |
| `streaming.get` | `fourthwall.api.streaming.get` | `read` | Read whether the shop counts as live on each streaming service. |
| `streaming.start` | `fourthwall.api.streaming.start` | `destructive` | Mark the shop as live on a streaming service, which turns on live features for viewers. |
| `thankYous.get` | `fourthwall.api.thankYous.get` | `read` | Read one thank-you. |
| `thankYous.listContributions` | `fourthwall.api.thankYous.listContributions` | `read` | List orders, donations and memberships you can send a thank-you for. The first page is 0. Raise page until it reaches totalPages. |
| `thankYous.send` | `fourthwall.api.thankYous.send` | `destructive` | Send a video or image of up to 25 MB to a supporter as a thank-you for an order, donation or membership. thankYous.listContributions returns the ID. |
| `tiers.create` | `fourthwall.api.tiers.create` | `destructive` | Add a membership tier that supporters can buy. Amounts are in cents for each currency. |
| `tiers.get` | `fourthwall.api.tiers.get` | `read` | Read one membership tier. |
| `tiers.list` | `fourthwall.api.tiers.list` | `read` | List membership tiers. |
| `tiers.update` | `fourthwall.api.tiers.update` | `destructive` | Change the name, text, image or price of a membership tier. Send every price, in cents for each currency. |
| `webhookEvents.get` | `fourthwall.api.webhookEvents.get` | `read` | Read one event Fourthwall sent. |
| `webhookEvents.list` | `fourthwall.api.webhookEvents.list` | `read` | List the events Fourthwall sent, with failed deliveries and their contents. The first page is 0. Raise page until it reaches totalPages. |
| `webhooks.create` | `fourthwall.api.webhooks.create` | `destructive` | Send events to an https address. They carry names, emails and orders. The signing key is in the shop settings under For developers. |
| `webhooks.delete` | `fourthwall.api.webhooks.delete` | `destructive` | Delete a webhook, so its address stops getting events. |
| `webhooks.get` | `fourthwall.api.webhooks.get` | `read` | Read one webhook. |
| `webhooks.list` | `fourthwall.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.update` | `fourthwall.api.webhooks.update` | `destructive` | Change the address and the event types of a webhook. The types you send replace the saved ones. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 29 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fourthwall

## License

Apache-2.0
