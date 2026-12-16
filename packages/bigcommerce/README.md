# @corsair-dev/bigcommerce

Manage a BigCommerce store through 630 REST operations and receive signed HTTPS events.

## Install

```bash
pnpm add @corsair-dev/bigcommerce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `abandonedCarts.get` | `bigcommerce.api.abandonedCarts.get` | `read` | Get Abandoned Cart. BigCommerce GET /v3/abandoned-carts/{token}. |
| `abandonedCarts.getChannelSettings` | `bigcommerce.api.abandonedCarts.getChannelSettings` | `read` | Get Channel Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings/channels/{channel_id}. |
| `abandonedCarts.getGlobalSettings` | `bigcommerce.api.abandonedCarts.getGlobalSettings` | `read` | Get Global Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings. |
| `abandonedCarts.updateChannelSettings` | `bigcommerce.api.abandonedCarts.updateChannelSettings` | `write` | Update Channel Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings/channels/{channel_id}. |
| `abandonedCarts.updateGlobalSettings` | `bigcommerce.api.abandonedCarts.updateGlobalSettings` | `write` | Update Global Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings. |
| `banners.count` | `bigcommerce.api.banners.count` | `read` | Get Count of Store Banners. BigCommerce GET /v2/banners/count. |
| `banners.create` | `bigcommerce.api.banners.create` | `write` | Create Banner. BigCommerce POST /v2/banners. |
| `banners.delete` | `bigcommerce.api.banners.delete` | `destructive` | Delete Banner. BigCommerce DELETE /v2/banners/{id}. |
| `banners.deleteAll` | `bigcommerce.api.banners.deleteAll` | `destructive` | Delete All Banners. BigCommerce DELETE /v2/banners. |
| `banners.get` | `bigcommerce.api.banners.get` | `read` | Get Banner. BigCommerce GET /v2/banners/{id}. |
| `banners.list` | `bigcommerce.api.banners.list` | `read` | List Banners. BigCommerce GET /v2/banners. |
| `banners.update` | `bigcommerce.api.banners.update` | `write` | Update Banner. BigCommerce PUT /v2/banners/{id}. |
| `blog.countPosts` | `bigcommerce.api.blog.countPosts` | `read` | Get Count of Blog Posts. BigCommerce GET /v2/blog/posts/count. |
| `blog.createPosts` | `bigcommerce.api.blog.createPosts` | `write` | Create Blog Post. BigCommerce POST /v2/blog/posts. |
| `blog.deleteAllPosts` | `bigcommerce.api.blog.deleteAllPosts` | `destructive` | Delete Blog Posts. BigCommerce DELETE /v2/blog/posts. |
| `blog.deletePost` | `bigcommerce.api.blog.deletePost` | `destructive` | Delete Blog Post. BigCommerce DELETE /v2/blog/posts/{id}. |
| `blog.getPost` | `bigcommerce.api.blog.getPost` | `read` | Get Blog Post. BigCommerce GET /v2/blog/posts/{id}. |
| `blog.listPosts` | `bigcommerce.api.blog.listPosts` | `read` | List Blog Posts. BigCommerce GET /v2/blog/posts. |
| `blog.listTags` | `bigcommerce.api.blog.listTags` | `read` | List Blog Tags. BigCommerce GET /v2/blog/tags. |
| `blog.updatePost` | `bigcommerce.api.blog.updatePost` | `write` | Update Blog Post. BigCommerce PUT /v2/blog/posts/{id}. |
| `brands.create` | `bigcommerce.api.brands.create` | `write` | Create Brand. BigCommerce POST /v3/catalog/brands. |
| `brands.createImage` | `bigcommerce.api.brands.createImage` | `write` | Create Brand Image. BigCommerce POST /v3/catalog/brands/{brand_id}/image. |
| `brands.createMetafield` | `bigcommerce.api.brands.createMetafield` | `write` | Create Brand Metafield. BigCommerce POST /v3/catalog/brands/{brand_id}/metafields. |
| `brands.createMetafields` | `bigcommerce.api.brands.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/brands/metafields. |
| `brands.delete` | `bigcommerce.api.brands.delete` | `destructive` | Delete Brand. BigCommerce DELETE /v3/catalog/brands/{brand_id}. |
| `brands.deleteImage` | `bigcommerce.api.brands.deleteImage` | `destructive` | Delete Brand Image. BigCommerce DELETE /v3/catalog/brands/{brand_id}/image. |
| `brands.deleteMany` | `bigcommerce.api.brands.deleteMany` | `destructive` | Delete Brands. BigCommerce DELETE /v3/catalog/brands. |
| `brands.deleteManyMetafields` | `bigcommerce.api.brands.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/brands/metafields. |
| `brands.deleteMetafield` | `bigcommerce.api.brands.deleteMetafield` | `destructive` | Delete Brand Metafield. BigCommerce DELETE /v3/catalog/brands/{brand_id}/metafields/{metafield_id}. |
| `brands.get` | `bigcommerce.api.brands.get` | `read` | Get Brand. BigCommerce GET /v3/catalog/brands/{brand_id}. |
| `brands.getMetafield` | `bigcommerce.api.brands.getMetafield` | `read` | Get Brand Metafield. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields/{metafield_id}. |
| `brands.list` | `bigcommerce.api.brands.list` | `read` | List Brands. BigCommerce GET /v3/catalog/brands. |
| `brands.listAllMetafields` | `bigcommerce.api.brands.listAllMetafields` | `read` | List Multiple Brand Metafields. BigCommerce GET /v3/catalog/brands/metafields. |
| `brands.listMetafields` | `bigcommerce.api.brands.listMetafields` | `read` | List Brand Metafields. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields. |
| `brands.update` | `bigcommerce.api.brands.update` | `write` | Update Brand. BigCommerce PUT /v3/catalog/brands/{brand_id}. |
| `brands.updateMetafield` | `bigcommerce.api.brands.updateMetafield` | `write` | Update Brand Metafield. BigCommerce PUT /v3/catalog/brands/{brand_id}/metafields/{metafield_id}. |
| `brands.updateMetafields` | `bigcommerce.api.brands.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/brands/metafields. |
| `carts.addLineItems` | `bigcommerce.api.carts.addLineItems` | `write` | Add Cart Line Items. BigCommerce POST /v3/carts/{cartId}/items. |
| `carts.create` | `bigcommerce.api.carts.create` | `write` | Create Cart. BigCommerce POST /v3/carts. |
| `carts.createMetafield` | `bigcommerce.api.carts.createMetafield` | `write` | Create Cart Metafield. BigCommerce POST /v3/carts/{cart_id}/metafields. |
| `carts.createMetafields` | `bigcommerce.api.carts.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/carts/metafields. |
| `carts.createRedirectUrl` | `bigcommerce.api.carts.createRedirectUrl` | `write` | Create Cart Redirect URL. BigCommerce POST /v3/carts/{cartId}/redirect_urls. |
| `carts.delete` | `bigcommerce.api.carts.delete` | `destructive` | Delete Cart. BigCommerce DELETE /v3/carts/{cartId}. |
| `carts.deleteLineItem` | `bigcommerce.api.carts.deleteLineItem` | `destructive` | Delete Cart Line Item. BigCommerce DELETE /v3/carts/{cartId}/items/{itemId}. |
| `carts.deleteManyMetafields` | `bigcommerce.api.carts.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/carts/metafields. |
| `carts.deleteMetafield` | `bigcommerce.api.carts.deleteMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/carts/{cart_id}/metafields/{metafield_id}. |
| `carts.get` | `bigcommerce.api.carts.get` | `read` | Get Cart. BigCommerce GET /v3/carts/{cartId}. |
| `carts.getChannelSettings` | `bigcommerce.api.carts.getChannelSettings` | `read` | Get Channel Cart Settings. BigCommerce GET /v3/carts/settings/channels/{channel_id}. |
| `carts.getGlobalSettings` | `bigcommerce.api.carts.getGlobalSettings` | `read` | Get Global Cart Settings. BigCommerce GET /v3/carts/settings. |
| `carts.getMetafield` | `bigcommerce.api.carts.getMetafield` | `read` | Get Cart Metafield. BigCommerce GET /v3/carts/{cart_id}/metafields/{metafield_id}. |
| `carts.listAllMetafields` | `bigcommerce.api.carts.listAllMetafields` | `read` | List Cart Metafields. BigCommerce GET /v3/carts/metafields. |
| `carts.listMetafields` | `bigcommerce.api.carts.listMetafields` | `read` | List Cart Metafields. BigCommerce GET /v3/carts/{cart_id}/metafields. |
| `carts.update` | `bigcommerce.api.carts.update` | `write` | Update Cart. BigCommerce PUT /v3/carts/{cartId}. |
| `carts.updateChannelSettings` | `bigcommerce.api.carts.updateChannelSettings` | `write` | Update Channel Cart Settings. BigCommerce PUT /v3/carts/settings/channels/{channel_id}. |
| `carts.updateGlobalSettings` | `bigcommerce.api.carts.updateGlobalSettings` | `write` | Update Global Cart Settings. BigCommerce PUT /v3/carts/settings. |
| `carts.updateLineItem` | `bigcommerce.api.carts.updateLineItem` | `write` | Update Cart Line Item. BigCommerce PUT /v3/carts/{cartId}/items/{itemId}. |
| `carts.updateMetafield` | `bigcommerce.api.carts.updateMetafield` | `write` | Update Cart Metafield. BigCommerce PUT /v3/carts/{cart_id}/metafields/{metafield_id}. |
| `carts.updateMetafields` | `bigcommerce.api.carts.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/carts/metafields. |
| `categories.createImage` | `bigcommerce.api.categories.createImage` | `write` | Create Category Image. BigCommerce POST /v3/catalog/categories/{category_id}/image. |
| `categories.createMetafield` | `bigcommerce.api.categories.createMetafield` | `write` | Create Category Metafield. BigCommerce POST /v3/catalog/categories/{category_id}/metafields. |
| `categories.createMetafields` | `bigcommerce.api.categories.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/categories/metafields. |
| `categories.deleteImage` | `bigcommerce.api.categories.deleteImage` | `destructive` | Delete Category Image. BigCommerce DELETE /v3/catalog/categories/{category_id}/image. |
| `categories.deleteManyMetafields` | `bigcommerce.api.categories.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/categories/metafields. |
| `categories.deleteMetafield` | `bigcommerce.api.categories.deleteMetafield` | `destructive` | Delete Category Metafield. BigCommerce DELETE /v3/catalog/categories/{category_id}/metafields/{metafield_id}. |
| `categories.getMetafield` | `bigcommerce.api.categories.getMetafield` | `read` | Get Category Metafield. BigCommerce GET /v3/catalog/categories/{category_id}/metafields/{metafield_id}. |
| `categories.listAllMetafields` | `bigcommerce.api.categories.listAllMetafields` | `read` | List Multiple Category Metafields. BigCommerce GET /v3/catalog/categories/metafields. |
| `categories.listMetafields` | `bigcommerce.api.categories.listMetafields` | `read` | List Category Metafields. BigCommerce GET /v3/catalog/categories/{category_id}/metafields. |
| `categories.listSortOrders` | `bigcommerce.api.categories.listSortOrders` | `read` | Get Product Sort Order. BigCommerce GET /v3/catalog/categories/{category_id}/products/sort-order. |
| `categories.updateMetafield` | `bigcommerce.api.categories.updateMetafield` | `write` | Update Category Metafield. BigCommerce PUT /v3/catalog/categories/{category_id}/metafields/{metafield_id}. |
| `categories.updateMetafields` | `bigcommerce.api.categories.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/categories/metafields. |
| `categories.updateSortOrders` | `bigcommerce.api.categories.updateSortOrders` | `write` | Update Product Sort Order. BigCommerce PUT /v3/catalog/categories/{category_id}/products/sort-order. |
| `channels.create` | `bigcommerce.api.channels.create` | `write` | Create Channel. BigCommerce POST /v3/channels. |
| `channels.createListings` | `bigcommerce.api.channels.createListings` | `write` | Create Channel Listings. BigCommerce POST /v3/channels/{channel_id}/listings. |
| `channels.createMenus` | `bigcommerce.api.channels.createMenus` | `write` | Create Channel Menus. BigCommerce POST /v3/channels/{channel_id}/channel-menus. |
| `channels.createMetafield` | `bigcommerce.api.channels.createMetafield` | `write` | Create Channel Metafield. BigCommerce POST /v3/channels/{channel_id}/metafields. |
| `channels.createMetafields` | `bigcommerce.api.channels.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/channels/metafields. |
| `channels.createMultipleCurrencyAssignments` | `bigcommerce.api.channels.createMultipleCurrencyAssignments` | `write` | Create Multiple Channels Currency Assignments. BigCommerce POST /v3/channels/currency-assignments. |
| `channels.createSingleCurrencyAssignments` | `bigcommerce.api.channels.createSingleCurrencyAssignments` | `write` | Create Channel Currency Assignments. BigCommerce POST /v3/channels/{channel_id}/currency-assignments. |
| `channels.createSite` | `bigcommerce.api.channels.createSite` | `write` | Create Channel Site. BigCommerce POST /v3/channels/{channel_id}/site. |
| `channels.deleteCheckoutUrl` | `bigcommerce.api.channels.deleteCheckoutUrl` | `destructive` | Delete Siteʼs Checkout URL. BigCommerce DELETE /v3/channels/{channel_id}/site/checkout-url. |
| `channels.deleteManyMetafields` | `bigcommerce.api.channels.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/channels/metafields. |
| `channels.deleteManySingleCurrencyAssignments` | `bigcommerce.api.channels.deleteManySingleCurrencyAssignments` | `destructive` | Delete Channel Currency Assignments. BigCommerce DELETE /v3/channels/{channel_id}/currency-assignments. |
| `channels.deleteMenus` | `bigcommerce.api.channels.deleteMenus` | `destructive` | Delete Channel Menus. BigCommerce DELETE /v3/channels/{channel_id}/channel-menus. |
| `channels.deleteMetafield` | `bigcommerce.api.channels.deleteMetafield` | `destructive` | Delete Channel Metafield. BigCommerce DELETE /v3/channels/{channel_id}/metafields/{metafield_id}. |
| `channels.deleteSite` | `bigcommerce.api.channels.deleteSite` | `destructive` | Delete Channel Site. BigCommerce DELETE /v3/channels/{channel_id}/site. |
| `channels.get` | `bigcommerce.api.channels.get` | `read` | Get Channel. BigCommerce GET /v3/channels/{channel_id}. |
| `channels.getActiveTheme` | `bigcommerce.api.channels.getActiveTheme` | `read` | Get Channel Active Theme. BigCommerce GET /v3/channels/{channel_id}/active-theme. |
| `channels.getListing` | `bigcommerce.api.channels.getListing` | `read` | Get Channel Listing. BigCommerce GET /v3/channels/{channel_id}/listings/{listing_id}. |
| `channels.getMenus` | `bigcommerce.api.channels.getMenus` | `read` | List Channel Menus. BigCommerce GET /v3/channels/{channel_id}/channel-menus. |
| `channels.getMetafield` | `bigcommerce.api.channels.getMetafield` | `read` | Get Channel Metafield. BigCommerce GET /v3/channels/{channel_id}/metafields/{metafield_id}. |
| `channels.getSite` | `bigcommerce.api.channels.getSite` | `read` | Get Channel Site. BigCommerce GET /v3/channels/{channel_id}/site. |
| `channels.list` | `bigcommerce.api.channels.list` | `read` | List Channels. BigCommerce GET /v3/channels. |
| `channels.listAllCurrencyAssignments` | `bigcommerce.api.channels.listAllCurrencyAssignments` | `read` | List Channels Currency Assignments. BigCommerce GET /v3/channels/currency-assignments. |
| `channels.listAllMetafields` | `bigcommerce.api.channels.listAllMetafields` | `read` | List Channel Metafields. BigCommerce GET /v3/channels/metafields. |
| `channels.listListings` | `bigcommerce.api.channels.listListings` | `read` | List Channel Listings. BigCommerce GET /v3/channels/{channel_id}/listings. |
| `channels.listMetafields` | `bigcommerce.api.channels.listMetafields` | `read` | List Channel Metafields. BigCommerce GET /v3/channels/{channel_id}/metafields. |
| `channels.listSingleCurrencyAssignments` | `bigcommerce.api.channels.listSingleCurrencyAssignments` | `read` | List Channel Currency Assignments. BigCommerce GET /v3/channels/{channel_id}/currency-assignments. |
| `channels.update` | `bigcommerce.api.channels.update` | `write` | Update Channel. BigCommerce PUT /v3/channels/{channel_id}. |
| `channels.updateCheckoutUrl` | `bigcommerce.api.channels.updateCheckoutUrl` | `write` | Upsert Siteʼs Checkout URL. BigCommerce PUT /v3/channels/{channel_id}/site/checkout-url. |
| `channels.updateListings` | `bigcommerce.api.channels.updateListings` | `write` | Update Channel Listings. BigCommerce PUT /v3/channels/{channel_id}/listings. |
| `channels.updateMetafield` | `bigcommerce.api.channels.updateMetafield` | `write` | Update Channel Metafield. BigCommerce PUT /v3/channels/{channel_id}/metafields/{metafield_id}. |
| `channels.updateMetafields` | `bigcommerce.api.channels.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/channels/metafields. |
| `channels.updateMultipleCurrencyAssignments` | `bigcommerce.api.channels.updateMultipleCurrencyAssignments` | `write` | Update Multiple Channels Currency Assignments. BigCommerce PUT /v3/channels/currency-assignments. |
| `channels.updateSingleCurrencyAssignments` | `bigcommerce.api.channels.updateSingleCurrencyAssignments` | `write` | Update Channel Currency Assignments. BigCommerce PUT /v3/channels/{channel_id}/currency-assignments. |
| `channels.updateSite` | `bigcommerce.api.channels.updateSite` | `write` | Update Channel Site. BigCommerce PUT /v3/channels/{channel_id}/site. |
| `checkouts.addBillingAddress` | `bigcommerce.api.checkouts.addBillingAddress` | `write` | Add Checkout Billing Address. BigCommerce POST /v3/checkouts/{checkoutId}/billing-address. |
| `checkouts.addConsignment` | `bigcommerce.api.checkouts.addConsignment` | `write` | Add Consignment to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/consignments. |
| `checkouts.addCoupon` | `bigcommerce.api.checkouts.addCoupon` | `write` | Add Coupon to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/coupons. |
| `checkouts.addDiscount` | `bigcommerce.api.checkouts.addDiscount` | `write` | Add Discount to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/discounts. |
| `checkouts.addFees` | `bigcommerce.api.checkouts.addFees` | `write` | Add Order Level Fees to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/fees. |
| `checkouts.createOrder` | `bigcommerce.api.checkouts.createOrder` | `destructive` | Create Order. BigCommerce POST /v3/checkouts/{checkoutId}/orders. |
| `checkouts.createToken` | `bigcommerce.api.checkouts.createToken` | `write` | Create Checkout Token. BigCommerce POST /v3/checkouts/{checkoutId}/token. |
| `checkouts.deleteConsignment` | `bigcommerce.api.checkouts.deleteConsignment` | `destructive` | Delete Checkout Consignment. BigCommerce DELETE /v3/checkouts/{checkoutId}/consignments/{consignmentId}. |
| `checkouts.deleteCoupon` | `bigcommerce.api.checkouts.deleteCoupon` | `destructive` | Delete Checkout Coupon. BigCommerce DELETE /v3/checkouts/{checkoutId}/coupons/{couponCode}. |
| `checkouts.deleteManyFees` | `bigcommerce.api.checkouts.deleteManyFees` | `destructive` | Delete Order Level Fees from Checkout. BigCommerce DELETE /v3/checkouts/{checkoutId}/fees. |
| `checkouts.get` | `bigcommerce.api.checkouts.get` | `read` | Get Checkout. BigCommerce GET /v3/checkouts/{checkoutId}. |
| `checkouts.getChannelSettings` | `bigcommerce.api.checkouts.getChannelSettings` | `read` | Get Channel-Specific Checkout Settings. BigCommerce GET /v3/checkouts/settings/channels/{channelId}. |
| `checkouts.getSettings` | `bigcommerce.api.checkouts.getSettings` | `read` | Get Checkout Settings. BigCommerce GET /v3/checkouts/settings. |
| `checkouts.update` | `bigcommerce.api.checkouts.update` | `write` | Update Customer Messages. BigCommerce PUT /v3/checkouts/{checkoutId}. |
| `checkouts.updateBillingAddress` | `bigcommerce.api.checkouts.updateBillingAddress` | `write` | Update Checkout Billing Address. BigCommerce PUT /v3/checkouts/{checkoutId}/billing-address/{addressId}. |
| `checkouts.updateChannelSettings` | `bigcommerce.api.checkouts.updateChannelSettings` | `write` | Update Channel-Specific Checkout Settings. BigCommerce PUT /v3/checkouts/settings/channels/{channelId}. |
| `checkouts.updateConsignment` | `bigcommerce.api.checkouts.updateConsignment` | `write` | Update Checkout Consignment. BigCommerce PUT /v3/checkouts/{checkoutId}/consignments/{consignmentId}. |
| `checkouts.updateFees` | `bigcommerce.api.checkouts.updateFees` | `write` | Update Order Level Fees in Checkout. BigCommerce PUT /v3/checkouts/{checkoutId}/fees. |
| `checkouts.updateSettings` | `bigcommerce.api.checkouts.updateSettings` | `write` | Update Checkout Settings. BigCommerce PUT /v3/checkouts/settings. |
| `content.createPages` | `bigcommerce.api.content.createPages` | `write` | Create Pages. BigCommerce POST /v3/content/pages. |
| `content.createPageWidgets` | `bigcommerce.api.content.createPageWidgets` | `write` | Publish or Overwrite Page Content. BigCommerce POST /v3/content/page-widgets. |
| `content.createPlacement` | `bigcommerce.api.content.createPlacement` | `write` | Create Placement. BigCommerce POST /v3/content/placements. |
| `content.createScript` | `bigcommerce.api.content.createScript` | `write` | Create Script. BigCommerce POST /v3/content/scripts. |
| `content.createWidget` | `bigcommerce.api.content.createWidget` | `write` | Create Widget. BigCommerce POST /v3/content/widgets. |
| `content.createWidgetTemplate` | `bigcommerce.api.content.createWidgetTemplate` | `write` | Create Widget Template. BigCommerce POST /v3/content/widget-templates. |
| `content.deleteManyPages` | `bigcommerce.api.content.deleteManyPages` | `destructive` | Delete Pages. BigCommerce DELETE /v3/content/pages. |
| `content.deletePage` | `bigcommerce.api.content.deletePage` | `destructive` | Delete Page. BigCommerce DELETE /v3/content/pages/{pageId}. |
| `content.deletePlacement` | `bigcommerce.api.content.deletePlacement` | `destructive` | Delete Placement. BigCommerce DELETE /v3/content/placements/{uuid}. |
| `content.deleteScript` | `bigcommerce.api.content.deleteScript` | `destructive` | Delete Script. BigCommerce DELETE /v3/content/scripts/{uuid}. |
| `content.deleteWidget` | `bigcommerce.api.content.deleteWidget` | `destructive` | Delete Widget. BigCommerce DELETE /v3/content/widgets/{uuid}. |
| `content.deleteWidgetTemplate` | `bigcommerce.api.content.deleteWidgetTemplate` | `destructive` | Delete Widget Template. BigCommerce DELETE /v3/content/widget-templates/{uuid}. |
| `content.getPage` | `bigcommerce.api.content.getPage` | `read` | Get Page. BigCommerce GET /v3/content/pages/{pageId}. |
| `content.getPlacement` | `bigcommerce.api.content.getPlacement` | `read` | Get Placement. BigCommerce GET /v3/content/placements/{uuid}. |
| `content.getScript` | `bigcommerce.api.content.getScript` | `read` | Get Script. BigCommerce GET /v3/content/scripts/{uuid}. |
| `content.getWidget` | `bigcommerce.api.content.getWidget` | `read` | Get Widget. BigCommerce GET /v3/content/widgets/{uuid}. |
| `content.getWidgetTemplate` | `bigcommerce.api.content.getWidgetTemplate` | `read` | Get Widget Template. BigCommerce GET /v3/content/widget-templates/{uuid}. |
| `content.listPages` | `bigcommerce.api.content.listPages` | `read` | List Pages. BigCommerce GET /v3/content/pages. |
| `content.listPageWidgets` | `bigcommerce.api.content.listPageWidgets` | `read` | Get Page Snapshot. BigCommerce GET /v3/content/page-widgets. |
| `content.listPlacements` | `bigcommerce.api.content.listPlacements` | `read` | List Placements. BigCommerce GET /v3/content/placements. |
| `content.listRegions` | `bigcommerce.api.content.listRegions` | `read` | List Theme Regions. BigCommerce GET /v3/content/regions. |
| `content.listScripts` | `bigcommerce.api.content.listScripts` | `read` | List Scripts. BigCommerce GET /v3/content/scripts. |
| `content.listWidgets` | `bigcommerce.api.content.listWidgets` | `read` | List Widgets. BigCommerce GET /v3/content/widgets. |
| `content.listWidgetTemplates` | `bigcommerce.api.content.listWidgetTemplates` | `read` | List Widget Templates. BigCommerce GET /v3/content/widget-templates. |
| `content.previewWidget` | `bigcommerce.api.content.previewWidget` | `write` | Render Widget Template. BigCommerce POST /v3/content/widget-templates/{uuid}/preview. |
| `content.updatePage` | `bigcommerce.api.content.updatePage` | `write` | Update Page. BigCommerce PUT /v3/content/pages/{pageId}. |
| `content.updatePages` | `bigcommerce.api.content.updatePages` | `write` | Update Pages. BigCommerce PUT /v3/content/pages. |
| `content.updatePlacement` | `bigcommerce.api.content.updatePlacement` | `write` | Update Placement. BigCommerce PUT /v3/content/placements/{uuid}. |
| `content.updateScript` | `bigcommerce.api.content.updateScript` | `write` | Update Script. BigCommerce PUT /v3/content/scripts/{uuid}. |
| `content.updateWidget` | `bigcommerce.api.content.updateWidget` | `write` | Update Widget. BigCommerce PUT /v3/content/widgets/{uuid}. |
| `content.updateWidgetTemplate` | `bigcommerce.api.content.updateWidgetTemplate` | `write` | Update Widget Template. BigCommerce PUT /v3/content/widget-templates/{uuid}. |
| `countries.count` | `bigcommerce.api.countries.count` | `read` | Get Count of Countries. BigCommerce GET /v2/countries/count. |
| `countries.countAllStates` | `bigcommerce.api.countries.countAllStates` | `read` | Get Count of States. BigCommerce GET /v2/countries/states/count. |
| `countries.countStates` | `bigcommerce.api.countries.countStates` | `read` | Get Count of Country’s States. BigCommerce GET /v2/countries/{country_id}/states/count. |
| `countries.get` | `bigcommerce.api.countries.get` | `read` | Get Country. BigCommerce GET /v2/countries/{id}. |
| `countries.getState` | `bigcommerce.api.countries.getState` | `read` | Get Countryʼs State. BigCommerce GET /v2/countries/{country_id}/states/{id}. |
| `countries.list` | `bigcommerce.api.countries.list` | `read` | List Countries. BigCommerce GET /v2/countries. |
| `countries.listAllStates` | `bigcommerce.api.countries.listAllStates` | `read` | List States. BigCommerce GET /v2/countries/states. |
| `countries.listStates` | `bigcommerce.api.countries.listStates` | `read` | List Countryʼs States. BigCommerce GET /v2/countries/{country_id}/states. |
| `coupons.count` | `bigcommerce.api.coupons.count` | `read` | Get Count of Coupons. BigCommerce GET /v2/coupons/count. |
| `coupons.create` | `bigcommerce.api.coupons.create` | `write` | Create Coupon. BigCommerce POST /v2/coupons. |
| `coupons.delete` | `bigcommerce.api.coupons.delete` | `destructive` | Delete Coupon. BigCommerce DELETE /v2/coupons/{id}. |
| `coupons.deleteAll` | `bigcommerce.api.coupons.deleteAll` | `destructive` | Delete All Coupons. BigCommerce DELETE /v2/coupons. |
| `coupons.list` | `bigcommerce.api.coupons.list` | `read` | List Coupons. BigCommerce GET /v2/coupons. |
| `coupons.update` | `bigcommerce.api.coupons.update` | `write` | Update Coupon. BigCommerce PUT /v2/coupons/{id}. |
| `currencies.create` | `bigcommerce.api.currencies.create` | `write` | Create Currency. BigCommerce POST /v2/currencies. |
| `currencies.delete` | `bigcommerce.api.currencies.delete` | `destructive` | Delete Currency. BigCommerce DELETE /v2/currencies/{id}. |
| `currencies.deleteAll` | `bigcommerce.api.currencies.deleteAll` | `destructive` | Delete All Currencies. BigCommerce DELETE /v2/currencies. |
| `currencies.get` | `bigcommerce.api.currencies.get` | `read` | Get Currency. BigCommerce GET /v2/currencies/{id}. |
| `currencies.list` | `bigcommerce.api.currencies.list` | `read` | List Currencies. BigCommerce GET /v2/currencies. |
| `currencies.update` | `bigcommerce.api.currencies.update` | `write` | Update Currency. BigCommerce PUT /v2/currencies/{id}. |
| `customerGroups.count` | `bigcommerce.api.customerGroups.count` | `read` | Get Count of Customer Groups. BigCommerce GET /v2/customer_groups/count. |
| `customerGroups.create` | `bigcommerce.api.customerGroups.create` | `write` | Create Customer Group. BigCommerce POST /v2/customer_groups. |
| `customerGroups.delete` | `bigcommerce.api.customerGroups.delete` | `destructive` | Delete Customer Group. BigCommerce DELETE /v2/customer_groups/{customer_group_id}. |
| `customerGroups.get` | `bigcommerce.api.customerGroups.get` | `read` | Get Customer Group. BigCommerce GET /v2/customer_groups/{customer_group_id}. |
| `customerGroups.list` | `bigcommerce.api.customerGroups.list` | `read` | List Customer Groups. BigCommerce GET /v2/customer_groups. |
| `customerGroups.update` | `bigcommerce.api.customerGroups.update` | `write` | Update Customer Group. BigCommerce PUT /v2/customer_groups/{customer_group_id}. |
| `customers.create` | `bigcommerce.api.customers.create` | `write` | Create Customers. BigCommerce POST /v3/customers. |
| `customers.createAddresses` | `bigcommerce.api.customers.createAddresses` | `write` | Create Customer Address. BigCommerce POST /v3/customers/addresses. |
| `customers.createAttributes` | `bigcommerce.api.customers.createAttributes` | `write` | Create Customer Attribute. BigCommerce POST /v3/customers/attributes. |
| `customers.createManyMetafields` | `bigcommerce.api.customers.createManyMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/customers/metafields. |
| `customers.createMetafields` | `bigcommerce.api.customers.createMetafields` | `write` | Create Customer Metafields. BigCommerce POST /v3/customers/{customerId}/metafields. |
| `customers.createSubscriber` | `bigcommerce.api.customers.createSubscriber` | `write` | Create Subscriber. BigCommerce POST /v3/customers/subscribers. |
| `customers.deleteMany` | `bigcommerce.api.customers.deleteMany` | `destructive` | Delete Customers. BigCommerce DELETE /v3/customers. |
| `customers.deleteManyAddresses` | `bigcommerce.api.customers.deleteManyAddresses` | `destructive` | Delete Customer Address. BigCommerce DELETE /v3/customers/addresses. |
| `customers.deleteManyAttributes` | `bigcommerce.api.customers.deleteManyAttributes` | `destructive` | Delete Customer Attributes. BigCommerce DELETE /v3/customers/attributes. |
| `customers.deleteManyAttributeValues` | `bigcommerce.api.customers.deleteManyAttributeValues` | `destructive` | Delete Customer Attribute Values. BigCommerce DELETE /v3/customers/attribute-values. |
| `customers.deleteManyMetafields` | `bigcommerce.api.customers.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/customers/metafields. |
| `customers.deleteManySubscribers` | `bigcommerce.api.customers.deleteManySubscribers` | `destructive` | Delete Subscribers. BigCommerce DELETE /v3/customers/subscribers. |
| `customers.deleteMetafieldsId` | `bigcommerce.api.customers.deleteMetafieldsId` | `destructive` | Delete Customer Metafield. BigCommerce DELETE /v3/customers/{customerId}/metafields/{metafieldId}. |
| `customers.deleteSubscriber` | `bigcommerce.api.customers.deleteSubscriber` | `destructive` | Delete Subscriber. BigCommerce DELETE /v3/customers/subscribers/{subscriber_id}. |
| `customers.getConsent` | `bigcommerce.api.customers.getConsent` | `read` | Get Customer Consent. BigCommerce GET /v3/customers/{customerId}/consent. |
| `customers.getMetafieldsId` | `bigcommerce.api.customers.getMetafieldsId` | `read` | Get Customer Metafield. BigCommerce GET /v3/customers/{customerId}/metafields/{metafieldId}. |
| `customers.getSettings` | `bigcommerce.api.customers.getSettings` | `read` | Get Customer Settings. BigCommerce GET /v3/customers/settings. |
| `customers.getSettingsChannel` | `bigcommerce.api.customers.getSettingsChannel` | `read` | Get Customer Settings per Channel. BigCommerce GET /v3/customers/settings/channels/{channel_id}. |
| `customers.getSubscriber` | `bigcommerce.api.customers.getSubscriber` | `read` | Get Subscriber. BigCommerce GET /v3/customers/subscribers/{subscriber_id}. |
| `customers.list` | `bigcommerce.api.customers.list` | `read` | List Customers. BigCommerce GET /v3/customers. |
| `customers.listAddresses` | `bigcommerce.api.customers.listAddresses` | `read` | List Customer Addresses. BigCommerce GET /v3/customers/addresses. |
| `customers.listAllMetafields` | `bigcommerce.api.customers.listAllMetafields` | `read` | List Customer Metafields. BigCommerce GET /v3/customers/metafields. |
| `customers.listAttributes` | `bigcommerce.api.customers.listAttributes` | `read` | List Customer Attributes. BigCommerce GET /v3/customers/attributes. |
| `customers.listAttributeValues` | `bigcommerce.api.customers.listAttributeValues` | `read` | List Customer Attribute Values. BigCommerce GET /v3/customers/attribute-values. |
| `customers.listFormFieldValues` | `bigcommerce.api.customers.listFormFieldValues` | `read` | List Customer Form Field Values. BigCommerce GET /v3/customers/form-field-values. |
| `customers.listMetafields` | `bigcommerce.api.customers.listMetafields` | `read` | List Customer Metafields. BigCommerce GET /v3/customers/{customerId}/metafields. |
| `customers.listStoredInstruments` | `bigcommerce.api.customers.listStoredInstruments` | `read` | List Stored Instruments. BigCommerce GET /v3/customers/{customerId}/stored-instruments. |
| `customers.listSubscribers` | `bigcommerce.api.customers.listSubscribers` | `read` | List Subscribers. BigCommerce GET /v3/customers/subscribers. |
| `customers.updateAddresses` | `bigcommerce.api.customers.updateAddresses` | `write` | Update Customer Address. BigCommerce PUT /v3/customers/addresses. |
| `customers.updateAttributes` | `bigcommerce.api.customers.updateAttributes` | `write` | Update Customer Attribute. BigCommerce PUT /v3/customers/attributes. |
| `customers.updateBatch` | `bigcommerce.api.customers.updateBatch` | `write` | Update Customers. BigCommerce PUT /v3/customers. |
| `customers.updateConsent` | `bigcommerce.api.customers.updateConsent` | `write` | Update Customer Consent. BigCommerce PUT /v3/customers/{customerId}/consent. |
| `customers.updateMetafield` | `bigcommerce.api.customers.updateMetafield` | `write` | Update Metafield. BigCommerce PUT /v3/customers/{customerId}/metafields/{metafieldId}. |
| `customers.updateMetafields` | `bigcommerce.api.customers.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/customers/metafields. |
| `customers.updateSettings` | `bigcommerce.api.customers.updateSettings` | `write` | Update Customer Settings. BigCommerce PUT /v3/customers/settings. |
| `customers.updateSettingsChannel` | `bigcommerce.api.customers.updateSettingsChannel` | `write` | Update Customer Settings per Channel. BigCommerce PUT /v3/customers/settings/channels/{channel_id}. |
| `customers.updateSubscriber` | `bigcommerce.api.customers.updateSubscriber` | `write` | Update Subscriber. BigCommerce PUT /v3/customers/subscribers/{subscriber_id}. |
| `customers.upsertAttributeValues` | `bigcommerce.api.customers.upsertAttributeValues` | `write` | Upsert Customer Attribute Values. BigCommerce PUT /v3/customers/attribute-values. |
| `customers.validateCredentials` | `bigcommerce.api.customers.validateCredentials` | `write` | Validate Customer Credentials. BigCommerce POST /v3/customers/validate-credentials. |
| `giftCertificates.create` | `bigcommerce.api.giftCertificates.create` | `write` | Create Gift Certificate. BigCommerce POST /v2/gift_certificates. |
| `giftCertificates.delete` | `bigcommerce.api.giftCertificates.delete` | `destructive` | Delete Gift Certificate. BigCommerce DELETE /v2/gift_certificates/{id}. |
| `giftCertificates.deleteAll` | `bigcommerce.api.giftCertificates.deleteAll` | `destructive` | Delete All Gift Certificates. BigCommerce DELETE /v2/gift_certificates. |
| `giftCertificates.get` | `bigcommerce.api.giftCertificates.get` | `read` | Get Gift Certificate. BigCommerce GET /v2/gift_certificates/{id}. |
| `giftCertificates.list` | `bigcommerce.api.giftCertificates.list` | `read` | List Gift Certificates. BigCommerce GET /v2/gift_certificates. |
| `giftCertificates.update` | `bigcommerce.api.giftCertificates.update` | `write` | Update Gift Certificate. BigCommerce PUT /v2/gift_certificates/{id}. |
| `inventory.adjustStock` | `bigcommerce.api.inventory.adjustStock` | `write` | Relative Adjustment. BigCommerce POST /v3/inventory/adjustments/relative. |
| `inventory.createLocationMetafield` | `bigcommerce.api.inventory.createLocationMetafield` | `write` | Create Metafield. BigCommerce POST /v3/inventory/locations/{location_id}/metafields. |
| `inventory.createLocations` | `bigcommerce.api.inventory.createLocations` | `write` | Create Locations. BigCommerce POST /v3/inventory/locations. |
| `inventory.createLocationsMetafields` | `bigcommerce.api.inventory.createLocationsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/inventory/locations/metafields. |
| `inventory.deleteLocationMetafield` | `bigcommerce.api.inventory.deleteLocationMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/inventory/locations/{location_id}/metafields/{metafield_id}. |
| `inventory.deleteManyLocations` | `bigcommerce.api.inventory.deleteManyLocations` | `destructive` | Delete Locations. BigCommerce DELETE /v3/inventory/locations. |
| `inventory.deleteManyLocationsMetafields` | `bigcommerce.api.inventory.deleteManyLocationsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/inventory/locations/metafields. |
| `inventory.getLocationMetafield` | `bigcommerce.api.inventory.getLocationMetafield` | `read` | Get Metafield. BigCommerce GET /v3/inventory/locations/{location_id}/metafields/{metafield_id}. |
| `inventory.listItems` | `bigcommerce.api.inventory.listItems` | `read` | List Inventory at Locations. BigCommerce GET /v3/inventory/items. |
| `inventory.listLocationItems` | `bigcommerce.api.inventory.listLocationItems` | `read` | Get Inventory at Location. BigCommerce GET /v3/inventory/locations/{location_id}/items. |
| `inventory.listLocationMetafields` | `bigcommerce.api.inventory.listLocationMetafields` | `read` | List Metafields. BigCommerce GET /v3/inventory/locations/{location_id}/metafields. |
| `inventory.listLocations` | `bigcommerce.api.inventory.listLocations` | `read` | List Locations. BigCommerce GET /v3/inventory/locations. |
| `inventory.listLocationsMetafields` | `bigcommerce.api.inventory.listLocationsMetafields` | `read` | List Metafields. BigCommerce GET /v3/inventory/locations/metafields. |
| `inventory.setStock` | `bigcommerce.api.inventory.setStock` | `write` | Absolute Adjustment. BigCommerce PUT /v3/inventory/adjustments/absolute. |
| `inventory.updateLocationItems` | `bigcommerce.api.inventory.updateLocationItems` | `write` | Update Inventory Settings for Location. BigCommerce PUT /v3/inventory/locations/{location_id}/items. |
| `inventory.updateLocationMetafield` | `bigcommerce.api.inventory.updateLocationMetafield` | `write` | Update Metafield. BigCommerce PUT /v3/inventory/locations/{location_id}/metafields/{metafield_id}. |
| `inventory.updateLocations` | `bigcommerce.api.inventory.updateLocations` | `write` | Update Locations. BigCommerce PUT /v3/inventory/locations. |
| `inventory.updateLocationsMetafields` | `bigcommerce.api.inventory.updateLocationsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/inventory/locations/metafields. |
| `marketing.createAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.createAbandonedCartEmailTemplate` | `write` | Create Abandoned Cart Email Template. BigCommerce POST /v3/marketing/abandoned-cart-emails. |
| `marketing.deleteAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.deleteAbandonedCartEmailTemplate` | `destructive` | Delete Email Template. BigCommerce DELETE /v3/marketing/abandoned-cart-emails/{id}. |
| `marketing.deleteEmailTemplateOverride` | `bigcommerce.api.marketing.deleteEmailTemplateOverride` | `destructive` | Delete Email Template Override. BigCommerce DELETE /v3/marketing/email-templates/{template-name}. |
| `marketing.getAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.getAbandonedCartEmailTemplate` | `read` | Get Email Template. BigCommerce GET /v3/marketing/abandoned-cart-emails/{id}. |
| `marketing.getAbandonedCartEmailTemplateSettings` | `bigcommerce.api.marketing.getAbandonedCartEmailTemplateSettings` | `read` | Get Email Template Settings. BigCommerce GET /v3/marketing/abandoned-cart-emails/settings. |
| `marketing.getDefaultAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.getDefaultAbandonedCartEmailTemplate` | `read` | Get Default Email Template. BigCommerce GET /v3/marketing/abandoned-cart-emails/default. |
| `marketing.getEmailTemplate` | `bigcommerce.api.marketing.getEmailTemplate` | `read` | Get Email Template. BigCommerce GET /v3/marketing/email-templates/{template-name}. |
| `marketing.listAbandonedCartEmailTemplates` | `bigcommerce.api.marketing.listAbandonedCartEmailTemplates` | `read` | List Abandoned Cart Email Templates. BigCommerce GET /v3/marketing/abandoned-cart-emails. |
| `marketing.listEmailTemplates` | `bigcommerce.api.marketing.listEmailTemplates` | `read` | List Email Templates. BigCommerce GET /v3/marketing/email-templates. |
| `marketing.updateAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.updateAbandonedCartEmailTemplate` | `write` | Update Email Template. BigCommerce PUT /v3/marketing/abandoned-cart-emails/{id}. |
| `marketing.updateAbandonedCartEmailTemplateSettings` | `bigcommerce.api.marketing.updateAbandonedCartEmailTemplateSettings` | `write` | Update Email Template Settings. BigCommerce PUT /v3/marketing/abandoned-cart-emails/settings. |
| `marketing.updateEmailTemplate` | `bigcommerce.api.marketing.updateEmailTemplate` | `write` | Update Template. BigCommerce PUT /v3/marketing/email-templates/{template-name}. |
| `orders.captureOrderPayment` | `bigcommerce.api.orders.captureOrderPayment` | `destructive` | Capture Order Payment. BigCommerce POST /v3/orders/{order_id}/payment_actions/capture. |
| `orders.count` | `bigcommerce.api.orders.count` | `read` | Get Count of Orders. BigCommerce GET /v2/orders/count. |
| `orders.countShipments` | `bigcommerce.api.orders.countShipments` | `read` | Get Count of Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments/count. |
| `orders.create` | `bigcommerce.api.orders.create` | `destructive` | Create Order. BigCommerce POST /v2/orders. |
| `orders.createMetafield` | `bigcommerce.api.orders.createMetafield` | `write` | Create Metafields. BigCommerce POST /v3/orders/{order_id}/metafields. |
| `orders.createMetafields` | `bigcommerce.api.orders.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/orders/metafields. |
| `orders.createPickup` | `bigcommerce.api.orders.createPickup` | `write` | Create Pickups. BigCommerce POST /v3/orders/pickups. |
| `orders.createShipments` | `bigcommerce.api.orders.createShipments` | `destructive` | Create Order Shipment. BigCommerce POST /v2/orders/{order_id}/shipments. |
| `orders.delete` | `bigcommerce.api.orders.delete` | `destructive` | Archive Order. BigCommerce DELETE /v2/orders/{order_id}. |
| `orders.deleteAll` | `bigcommerce.api.orders.deleteAll` | `destructive` | Delete All Orders. BigCommerce DELETE /v2/orders. |
| `orders.deleteManyMetafields` | `bigcommerce.api.orders.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/orders/metafields. |
| `orders.deleteManyShipments` | `bigcommerce.api.orders.deleteManyShipments` | `destructive` | Delete Order Shipments. BigCommerce DELETE /v2/orders/{order_id}/shipments. |
| `orders.deleteMetafield` | `bigcommerce.api.orders.deleteMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/orders/{order_id}/metafields/{metafield_id}. |
| `orders.deletePickup` | `bigcommerce.api.orders.deletePickup` | `destructive` | Delete Pickups. BigCommerce DELETE /v3/orders/pickups. |
| `orders.deleteShipment` | `bigcommerce.api.orders.deleteShipment` | `destructive` | Delete Order Shipment. BigCommerce DELETE /v2/orders/{order_id}/shipments/{shipment_id}. |
| `orders.get` | `bigcommerce.api.orders.get` | `read` | Get Order. BigCommerce GET /v2/orders/{order_id}. |
| `orders.getChannelSettings` | `bigcommerce.api.orders.getChannelSettings` | `read` | Get Channel Order Settings. BigCommerce GET /v3/orders/settings/channels/{channel_id}. |
| `orders.getGlobalSettings` | `bigcommerce.api.orders.getGlobalSettings` | `read` | Get Global Order Settings. BigCommerce GET /v3/orders/settings. |
| `orders.getMetafield` | `bigcommerce.api.orders.getMetafield` | `read` | Get Metafield. BigCommerce GET /v3/orders/{order_id}/metafields/{metafield_id}. |
| `orders.getPickup` | `bigcommerce.api.orders.getPickup` | `read` | List Pickups. BigCommerce GET /v3/orders/pickups. |
| `orders.getProduct` | `bigcommerce.api.orders.getProduct` | `read` | Get Order Product. BigCommerce GET /v2/orders/{order_id}/products/{product_id}. |
| `orders.getRefund` | `bigcommerce.api.orders.getRefund` | `read` | Get Order Refund. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds/{refund_id}. |
| `orders.getShipment` | `bigcommerce.api.orders.getShipment` | `read` | Get Shipment. BigCommerce GET /v2/orders/{order_id}/shipments/{shipment_id}. |
| `orders.getShippingAddress` | `bigcommerce.api.orders.getShippingAddress` | `read` | Get Shipping Address. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{id}. |
| `orders.getStoreRefund` | `bigcommerce.api.orders.getStoreRefund` | `read` | Get Refund. BigCommerce GET /v3/orders/payment_actions/refunds/{refund_id}. |
| `orders.list` | `bigcommerce.api.orders.list` | `read` | List Orders. BigCommerce GET /v2/orders. |
| `orders.listAllMetafields` | `bigcommerce.api.orders.listAllMetafields` | `read` | List Order Metafields. BigCommerce GET /v3/orders/metafields. |
| `orders.listConsignments` | `bigcommerce.api.orders.listConsignments` | `read` | List Consignments. BigCommerce GET /v2/orders/{order_id}/consignments. |
| `orders.listConsignmentShippingQuotes` | `bigcommerce.api.orders.listConsignmentShippingQuotes` | `read` | List Consignment Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/consignments/shipping/{shipping_consignment_id}/shipping_quotes. |
| `orders.listCoupons` | `bigcommerce.api.orders.listCoupons` | `read` | List Order Coupons. BigCommerce GET /v2/orders/{order_id}/coupons. |
| `orders.listFees` | `bigcommerce.api.orders.listFees` | `read` | List Fees. BigCommerce GET /v2/orders/{order_id}/fees. |
| `orders.listMessages` | `bigcommerce.api.orders.listMessages` | `read` | List Order Messages. BigCommerce GET /v2/orders/{order_id}/messages. |
| `orders.listMetafields` | `bigcommerce.api.orders.listMetafields` | `read` | List Order Metafields. BigCommerce GET /v3/orders/{order_id}/metafields. |
| `orders.listProducts` | `bigcommerce.api.orders.listProducts` | `read` | List Order Products. BigCommerce GET /v2/orders/{order_id}/products. |
| `orders.listRefunds` | `bigcommerce.api.orders.listRefunds` | `read` | List Refunds for Order. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds. |
| `orders.listShipments` | `bigcommerce.api.orders.listShipments` | `read` | List Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments. |
| `orders.listShippingAddresses` | `bigcommerce.api.orders.listShippingAddresses` | `read` | List Order Shipping Addresses. BigCommerce GET /v2/orders/{order_id}/shipping_addresses. |
| `orders.listShippingAddressShippingQuotes` | `bigcommerce.api.orders.listShippingAddressShippingQuotes` | `read` | List Order Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{shipping_address_id}/shipping_quotes. |
| `orders.listStoreRefunds` | `bigcommerce.api.orders.listStoreRefunds` | `read` | List Refunds. BigCommerce GET /v3/orders/payment_actions/refunds. |
| `orders.listTaxes` | `bigcommerce.api.orders.listTaxes` | `read` | List Order Taxes. BigCommerce GET /v2/orders/{order_id}/taxes. |
| `orders.listTransactions` | `bigcommerce.api.orders.listTransactions` | `read` | List Transactions. BigCommerce GET /v3/orders/{order_id}/transactions. |
| `orders.quoteRefund` | `bigcommerce.api.orders.quoteRefund` | `read` | Create Refund Quote. BigCommerce POST /v3/orders/{order_id}/payment_actions/refund_quotes. |
| `orders.refund` | `bigcommerce.api.orders.refund` | `destructive` | Create Refund. BigCommerce POST /v3/orders/{order_id}/payment_actions/refunds. |
| `orders.update` | `bigcommerce.api.orders.update` | `destructive` | Update Order. BigCommerce PUT /v2/orders/{order_id}. |
| `orders.updateChannelSettings` | `bigcommerce.api.orders.updateChannelSettings` | `write` | Update Channel Order Settings. BigCommerce PUT /v3/orders/settings/channels/{channel_id}. |
| `orders.updateGlobalSettings` | `bigcommerce.api.orders.updateGlobalSettings` | `write` | Update Global Order Settings. BigCommerce PUT /v3/orders/settings. |
| `orders.updateMetafield` | `bigcommerce.api.orders.updateMetafield` | `write` | Update Metafield. BigCommerce PUT /v3/orders/{order_id}/metafields/{metafield_id}. |
| `orders.updateMetafields` | `bigcommerce.api.orders.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/orders/metafields. |
| `orders.updatePickup` | `bigcommerce.api.orders.updatePickup` | `write` | Update Pickups. BigCommerce PUT /v3/orders/pickups. |
| `orders.updateShipment` | `bigcommerce.api.orders.updateShipment` | `destructive` | Update Shipment. BigCommerce PUT /v2/orders/{order_id}/shipments/{shipment_id}. |
| `orders.updateShippingAddress` | `bigcommerce.api.orders.updateShippingAddress` | `write` | Update Shipping Address. BigCommerce PUT /v2/orders/{order_id}/shipping_addresses/{id}. |
| `orders.voidOrderPayment` | `bigcommerce.api.orders.voidOrderPayment` | `destructive` | Void. BigCommerce POST /v3/orders/{order_id}/payment_actions/void. |
| `orderStatuses.getStatus` | `bigcommerce.api.orderStatuses.getStatus` | `read` | Get Single Order Status by ID. BigCommerce GET /v2/order_statuses/{status_id}. |
| `orderStatuses.list` | `bigcommerce.api.orderStatuses.list` | `read` | List Order Statuses. BigCommerce GET /v2/order_statuses. |
| `payments.createAccessToken` | `bigcommerce.api.payments.createAccessToken` | `destructive` | Create Payment Access Token. BigCommerce POST /v3/payments/access_tokens. |
| `payments.listMethods` | `bigcommerce.api.payments.listMethods` | `read` | List Accepted Payment Methods. BigCommerce GET /v3/payments/methods. |
| `pickup.createMethods` | `bigcommerce.api.pickup.createMethods` | `write` | Create Pickup Methods. BigCommerce POST /v3/pickup/methods. |
| `pickup.deleteManyMethods` | `bigcommerce.api.pickup.deleteManyMethods` | `destructive` | Delete Pickup Methods. BigCommerce DELETE /v3/pickup/methods. |
| `pickup.listMethods` | `bigcommerce.api.pickup.listMethods` | `read` | List Pickup Methods. BigCommerce GET /v3/pickup/methods. |
| `pickup.listOptions` | `bigcommerce.api.pickup.listOptions` | `write` | Find Available Pickup Options. BigCommerce POST /v3/pickup/options. |
| `pickup.updateMethods` | `bigcommerce.api.pickup.updateMethods` | `write` | Update Pickup Methods. BigCommerce PUT /v3/pickup/methods. |
| `pricelists.create` | `bigcommerce.api.pricelists.create` | `write` | Create Price List. BigCommerce POST /v3/pricelists. |
| `pricelists.createPriceListAssignments` | `bigcommerce.api.pricelists.createPriceListAssignments` | `write` | Create Price List Assignments. BigCommerce POST /v3/pricelists/assignments. |
| `pricelists.createPriceListRecords` | `bigcommerce.api.pricelists.createPriceListRecords` | `write` | Create Price List Records. BigCommerce POST /v3/pricelists/{price_list_id}/records. |
| `pricelists.createPriceListsRecords` | `bigcommerce.api.pricelists.createPriceListsRecords` | `write` | Create Batch of Price Lists Records. BigCommerce POST /v3/pricelists/records. |
| `pricelists.delete` | `bigcommerce.api.pricelists.delete` | `destructive` | Delete Price List. BigCommerce DELETE /v3/pricelists/{price_list_id}. |
| `pricelists.deleteAll` | `bigcommerce.api.pricelists.deleteAll` | `destructive` | Delete All Price Lists. BigCommerce DELETE /v3/pricelists. |
| `pricelists.deleteManyPriceListAssignments` | `bigcommerce.api.pricelists.deleteManyPriceListAssignments` | `destructive` | Delete Price List Assignments. BigCommerce DELETE /v3/pricelists/assignments. |
| `pricelists.deleteManyPriceListRecords` | `bigcommerce.api.pricelists.deleteManyPriceListRecords` | `destructive` | Delete Price List Record. BigCommerce DELETE /v3/pricelists/{price_list_id}/records. |
| `pricelists.deletePriceListRecord` | `bigcommerce.api.pricelists.deletePriceListRecord` | `destructive` | Delete Price Record by Currency Code. BigCommerce DELETE /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}. |
| `pricelists.get` | `bigcommerce.api.pricelists.get` | `read` | Get Price List. BigCommerce GET /v3/pricelists/{price_list_id}. |
| `pricelists.getPriceListRecord` | `bigcommerce.api.pricelists.getPriceListRecord` | `read` | Get Price Record by Currency Code. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}. |
| `pricelists.getPriceListRecordsByVariantId` | `bigcommerce.api.pricelists.getPriceListRecordsByVariantId` | `read` | List Price Records by Variant. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}. |
| `pricelists.list` | `bigcommerce.api.pricelists.list` | `read` | List Price Lists. BigCommerce GET /v3/pricelists. |
| `pricelists.listListOfPriceListAssignments` | `bigcommerce.api.pricelists.listListOfPriceListAssignments` | `read` | Get Price List Assignments. BigCommerce GET /v3/pricelists/assignments. |
| `pricelists.listPriceListRecords` | `bigcommerce.api.pricelists.listPriceListRecords` | `read` | List Price List Records. BigCommerce GET /v3/pricelists/{price_list_id}/records. |
| `pricelists.setPriceListRecord` | `bigcommerce.api.pricelists.setPriceListRecord` | `write` | Set Price List Record by Currency Code. BigCommerce PUT /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}. |
| `pricelists.update` | `bigcommerce.api.pricelists.update` | `write` | Update Price List. BigCommerce PUT /v3/pricelists/{price_list_id}. |
| `pricelists.upsertPriceListAssignment` | `bigcommerce.api.pricelists.upsertPriceListAssignment` | `write` | Upsert Price List Assignment. BigCommerce PUT /v3/pricelists/{price_list_id}/assignments. |
| `pricelists.upsertPriceListRecords` | `bigcommerce.api.pricelists.upsertPriceListRecords` | `write` | Upsert Price List Records. BigCommerce PUT /v3/pricelists/{price_list_id}/records. |
| `pricelists.upsertPriceListsRecords` | `bigcommerce.api.pricelists.upsertPriceListsRecords` | `write` | Create or Update Batch of Price Lists Records. BigCommerce PUT /v3/pricelists/records. |
| `products.create` | `bigcommerce.api.products.create` | `write` | Create Product. BigCommerce POST /v3/catalog/products. |
| `products.createBulkPricingRule` | `bigcommerce.api.products.createBulkPricingRule` | `write` | Create Bulk Pricing Rule. BigCommerce POST /v3/catalog/products/{product_id}/bulk-pricing-rules. |
| `products.createCategoryAssignments` | `bigcommerce.api.products.createCategoryAssignments` | `write` | Create Products Category Assignments. BigCommerce PUT /v3/catalog/products/category-assignments. |
| `products.createChannelAssignments` | `bigcommerce.api.products.createChannelAssignments` | `write` | Create Products Channel Assignments. BigCommerce PUT /v3/catalog/products/channel-assignments. |
| `products.createComplexRule` | `bigcommerce.api.products.createComplexRule` | `write` | Create Complex Rule. BigCommerce POST /v3/catalog/products/{product_id}/complex-rules. |
| `products.createCustomField` | `bigcommerce.api.products.createCustomField` | `write` | Create Product Custom Field. BigCommerce POST /v3/catalog/products/{product_id}/custom-fields. |
| `products.createImage` | `bigcommerce.api.products.createImage` | `write` | Create Product Image. BigCommerce POST /v3/catalog/products/{product_id}/images. |
| `products.createMetafield` | `bigcommerce.api.products.createMetafield` | `write` | Create Product Metafield. BigCommerce POST /v3/catalog/products/{product_id}/metafields. |
| `products.createMetafields` | `bigcommerce.api.products.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/products/metafields. |
| `products.createModifier` | `bigcommerce.api.products.createModifier` | `write` | Create Product Modifier. BigCommerce POST /v3/catalog/products/{product_id}/modifiers. |
| `products.createModifierImage` | `bigcommerce.api.products.createModifierImage` | `write` | Create Product Modifier Image. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image. |
| `products.createModifierValue` | `bigcommerce.api.products.createModifierValue` | `write` | Create Product Modifier Value. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values. |
| `products.createReview` | `bigcommerce.api.products.createReview` | `write` | Create Product Review. BigCommerce POST /v3/catalog/products/{product_id}/reviews. |
| `products.createVariant` | `bigcommerce.api.products.createVariant` | `write` | Create Product Variant. BigCommerce POST /v3/catalog/products/{product_id}/variants. |
| `products.createVariantImage` | `bigcommerce.api.products.createVariantImage` | `write` | Create Product Variant Image. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/image. |
| `products.createVariantMetafield` | `bigcommerce.api.products.createVariantMetafield` | `write` | Create Product Variant Metafield. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/metafields. |
| `products.createVariantOption` | `bigcommerce.api.products.createVariantOption` | `write` | Create Product Variant Option. BigCommerce POST /v3/catalog/products/{product_id}/options. |
| `products.createVariantOptionValue` | `bigcommerce.api.products.createVariantOptionValue` | `write` | Create Product Variant Option Value. BigCommerce POST /v3/catalog/products/{product_id}/options/{option_id}/values. |
| `products.createVideo` | `bigcommerce.api.products.createVideo` | `write` | Create Product Video. BigCommerce POST /v3/catalog/products/{product_id}/videos. |
| `products.delete` | `bigcommerce.api.products.delete` | `destructive` | Delete Product. BigCommerce DELETE /v3/catalog/products/{product_id}. |
| `products.deleteBulkPricingRule` | `bigcommerce.api.products.deleteBulkPricingRule` | `destructive` | Delete Bulk Pricing Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}. |
| `products.deleteComplexRule` | `bigcommerce.api.products.deleteComplexRule` | `destructive` | Delete Product Complex Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}. |
| `products.deleteCustomField` | `bigcommerce.api.products.deleteCustomField` | `destructive` | Delete Product Custom Field. BigCommerce DELETE /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}. |
| `products.deleteImage` | `bigcommerce.api.products.deleteImage` | `destructive` | Delete Product Image. BigCommerce DELETE /v3/catalog/products/{product_id}/images/{image_id}. |
| `products.deleteMany` | `bigcommerce.api.products.deleteMany` | `destructive` | Delete Products. BigCommerce DELETE /v3/catalog/products. |
| `products.deleteManyCategoryAssignments` | `bigcommerce.api.products.deleteManyCategoryAssignments` | `destructive` | Delete Products Category Assignments. BigCommerce DELETE /v3/catalog/products/category-assignments. |
| `products.deleteManyChannelAssignments` | `bigcommerce.api.products.deleteManyChannelAssignments` | `destructive` | Delete Products Channel Assignments. BigCommerce DELETE /v3/catalog/products/channel-assignments. |
| `products.deleteManyMetafields` | `bigcommerce.api.products.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/products/metafields. |
| `products.deleteMetafield` | `bigcommerce.api.products.deleteMetafield` | `destructive` | Delete Product Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/metafields/{metafield_id}. |
| `products.deleteModifier` | `bigcommerce.api.products.deleteModifier` | `destructive` | Delete Product Modifier. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}. |
| `products.deleteModifierValue` | `bigcommerce.api.products.deleteModifierValue` | `destructive` | Delete Product Modifier Value. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}. |
| `products.deleteReview` | `bigcommerce.api.products.deleteReview` | `destructive` | Delete Product Review. BigCommerce DELETE /v3/catalog/products/{product_id}/reviews/{review_id}. |
| `products.deleteVariant` | `bigcommerce.api.products.deleteVariant` | `destructive` | Delete Product Variant. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}. |
| `products.deleteVariantMetafield` | `bigcommerce.api.products.deleteVariantMetafield` | `destructive` | Delete Product Variant Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}. |
| `products.deleteVariantOption` | `bigcommerce.api.products.deleteVariantOption` | `destructive` | Delete Product Variant Option. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}. |
| `products.deleteVariantOptionValue` | `bigcommerce.api.products.deleteVariantOptionValue` | `destructive` | Delete Product Variant Option Value. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}. |
| `products.deleteVideo` | `bigcommerce.api.products.deleteVideo` | `destructive` | Delete Product Video. BigCommerce DELETE /v3/catalog/products/{product_id}/videos/{id}. |
| `products.get` | `bigcommerce.api.products.get` | `read` | Get Product. BigCommerce GET /v3/catalog/products/{product_id}. |
| `products.getBulkPricingRule` | `bigcommerce.api.products.getBulkPricingRule` | `read` | Get Bulk Pricing Rule. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}. |
| `products.getComplexRule` | `bigcommerce.api.products.getComplexRule` | `read` | Get Product Complex Rule. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}. |
| `products.getCustomField` | `bigcommerce.api.products.getCustomField` | `read` | Get Product Custom Field. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}. |
| `products.getImage` | `bigcommerce.api.products.getImage` | `read` | Get Product Image. BigCommerce GET /v3/catalog/products/{product_id}/images/{image_id}. |
| `products.getMetafield` | `bigcommerce.api.products.getMetafield` | `read` | Get Product Metafield. BigCommerce GET /v3/catalog/products/{product_id}/metafields/{metafield_id}. |
| `products.getModifier` | `bigcommerce.api.products.getModifier` | `read` | Get Product Modifier. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}. |
| `products.getModifierValue` | `bigcommerce.api.products.getModifierValue` | `read` | Get Product Modifier Value. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}. |
| `products.getReview` | `bigcommerce.api.products.getReview` | `read` | Get Product Review. BigCommerce GET /v3/catalog/products/{product_id}/reviews/{review_id}. |
| `products.getVariant` | `bigcommerce.api.products.getVariant` | `read` | Get Product Variant. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}. |
| `products.getVariantMetafield` | `bigcommerce.api.products.getVariantMetafield` | `read` | Get Product Variant Metafield. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}. |
| `products.getVariantOption` | `bigcommerce.api.products.getVariantOption` | `read` | Get Product Variant Option. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}. |
| `products.getVariantOptionValue` | `bigcommerce.api.products.getVariantOptionValue` | `read` | Get Product Variant Option Value. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}. |
| `products.getVideo` | `bigcommerce.api.products.getVideo` | `read` | Get Product Video. BigCommerce GET /v3/catalog/products/{product_id}/videos/{id}. |
| `products.list` | `bigcommerce.api.products.list` | `read` | List Products. BigCommerce GET /v3/catalog/products. |
| `products.listAllBulkPricingRules` | `bigcommerce.api.products.listAllBulkPricingRules` | `read` | List Bulk Pricing Rules. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules. |
| `products.listAllMetafields` | `bigcommerce.api.products.listAllMetafields` | `read` | List Multiple Product Metafields. BigCommerce GET /v3/catalog/products/metafields. |
| `products.listCategoryAssignments` | `bigcommerce.api.products.listCategoryAssignments` | `read` | List Products Category Assignments. BigCommerce GET /v3/catalog/products/category-assignments. |
| `products.listChannelAssignments` | `bigcommerce.api.products.listChannelAssignments` | `read` | List Products Channel Assignments. BigCommerce GET /v3/catalog/products/channel-assignments. |
| `products.listComplexRules` | `bigcommerce.api.products.listComplexRules` | `read` | List Complex Rules. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules. |
| `products.listCustomFields` | `bigcommerce.api.products.listCustomFields` | `read` | List Product Custom Fields. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields. |
| `products.listImages` | `bigcommerce.api.products.listImages` | `read` | List Product Images. BigCommerce GET /v3/catalog/products/{product_id}/images. |
| `products.listMetafields` | `bigcommerce.api.products.listMetafields` | `read` | List Product Metafields. BigCommerce GET /v3/catalog/products/{product_id}/metafields. |
| `products.listModifiers` | `bigcommerce.api.products.listModifiers` | `read` | List Product Modifiers. BigCommerce GET /v3/catalog/products/{product_id}/modifiers. |
| `products.listModifierValues` | `bigcommerce.api.products.listModifierValues` | `read` | List Product Modifier Values. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values. |
| `products.listReviews` | `bigcommerce.api.products.listReviews` | `read` | List Product Reviews. BigCommerce GET /v3/catalog/products/{product_id}/reviews. |
| `products.listVariantMetafields` | `bigcommerce.api.products.listVariantMetafields` | `read` | List Product Variant Metafields. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields. |
| `products.listVariantOptions` | `bigcommerce.api.products.listVariantOptions` | `read` | List Product Variant Options. BigCommerce GET /v3/catalog/products/{product_id}/options. |
| `products.listVariantOptionValues` | `bigcommerce.api.products.listVariantOptionValues` | `read` | List Product Variant Option Values. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values. |
| `products.listVariants` | `bigcommerce.api.products.listVariants` | `read` | List Product Variants. BigCommerce GET /v3/catalog/products/{product_id}/variants. |
| `products.listVideos` | `bigcommerce.api.products.listVideos` | `read` | List Product Videos. BigCommerce GET /v3/catalog/products/{product_id}/videos. |
| `products.update` | `bigcommerce.api.products.update` | `write` | Update Product. BigCommerce PUT /v3/catalog/products/{product_id}. |
| `products.updateBatch` | `bigcommerce.api.products.updateBatch` | `write` | Update Products (batch). BigCommerce PUT /v3/catalog/products. |
| `products.updateBulkPricingRule` | `bigcommerce.api.products.updateBulkPricingRule` | `write` | Update Bulk Pricing Rule. BigCommerce PUT /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}. |
| `products.updateComplexRule` | `bigcommerce.api.products.updateComplexRule` | `write` | Update Product Complex Rule. BigCommerce PUT /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}. |
| `products.updateCustomField` | `bigcommerce.api.products.updateCustomField` | `write` | Update Product Custom Field. BigCommerce PUT /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}. |
| `products.updateImage` | `bigcommerce.api.products.updateImage` | `write` | Update Product Image. BigCommerce PUT /v3/catalog/products/{product_id}/images/{image_id}. |
| `products.updateMetafield` | `bigcommerce.api.products.updateMetafield` | `write` | Update Product Metafield. BigCommerce PUT /v3/catalog/products/{product_id}/metafields/{metafield_id}. |
| `products.updateMetafields` | `bigcommerce.api.products.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/products/metafields. |
| `products.updateModifier` | `bigcommerce.api.products.updateModifier` | `write` | Update Product Modifier. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}. |
| `products.updateModifierValue` | `bigcommerce.api.products.updateModifierValue` | `write` | Update Product Modifier Value. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}. |
| `products.updateReview` | `bigcommerce.api.products.updateReview` | `write` | Update Product Review. BigCommerce PUT /v3/catalog/products/{product_id}/reviews/{review_id}. |
| `products.updateVariant` | `bigcommerce.api.products.updateVariant` | `write` | Update Product Variant. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}. |
| `products.updateVariantMetafield` | `bigcommerce.api.products.updateVariantMetafield` | `write` | Update Product Variant Metafields. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}. |
| `products.updateVariantOption` | `bigcommerce.api.products.updateVariantOption` | `write` | Update Product Variant Option. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}. |
| `products.updateVariantOptionValue` | `bigcommerce.api.products.updateVariantOptionValue` | `write` | Update Product Variant Option Value. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}. |
| `products.updateVideo` | `bigcommerce.api.products.updateVideo` | `write` | Update Product Video. BigCommerce PUT /v3/catalog/products/{product_id}/videos/{id}. |
| `promotions.archivePromotions` | `bigcommerce.api.promotions.archivePromotions` | `write` | Archive Multiple Promotions. BigCommerce POST /v3/promotions/archive. |
| `promotions.create` | `bigcommerce.api.promotions.create` | `write` | Create Promotion. BigCommerce POST /v3/promotions. |
| `promotions.createCode` | `bigcommerce.api.promotions.createCode` | `write` | Create Coupon Code. BigCommerce POST /v3/promotions/{promotion_id}/codes. |
| `promotions.delete` | `bigcommerce.api.promotions.delete` | `destructive` | Delete Promotion. BigCommerce DELETE /v3/promotions/{id}. |
| `promotions.deleteCouponCode` | `bigcommerce.api.promotions.deleteCouponCode` | `destructive` | Delete Coupon Code by ID. BigCommerce DELETE /v3/promotions/{promotion_id}/codes/{code_id}. |
| `promotions.deleteCouponCodeByCode` | `bigcommerce.api.promotions.deleteCouponCodeByCode` | `destructive` | Delete Coupon Code. BigCommerce DELETE /v3/promotions/codes. |
| `promotions.deleteMany` | `bigcommerce.api.promotions.deleteMany` | `destructive` | Delete Multiple Promotions. BigCommerce DELETE /v3/promotions. |
| `promotions.deleteManyCouponCodes` | `bigcommerce.api.promotions.deleteManyCouponCodes` | `destructive` | Delete Multiple Coupon Codes. BigCommerce DELETE /v3/promotions/{promotion_id}/codes. |
| `promotions.generatePromotionCodesBatch` | `bigcommerce.api.promotions.generatePromotionCodesBatch` | `write` | Generate Multiple Coupon Codes. BigCommerce POST /v3/promotions/{promotion_id}/codegen. |
| `promotions.get` | `bigcommerce.api.promotions.get` | `read` | Get Promotion. BigCommerce GET /v3/promotions/{id}. |
| `promotions.getCouponCodeByCode` | `bigcommerce.api.promotions.getCouponCodeByCode` | `read` | Get Coupon Code. BigCommerce GET /v3/promotions/codes. |
| `promotions.getGlobalSettings` | `bigcommerce.api.promotions.getGlobalSettings` | `read` | Get Global Promotion Settings. BigCommerce GET /v3/promotions/settings. |
| `promotions.getLatestTask` | `bigcommerce.api.promotions.getLatestTask` | `read` | Get Latest Promotion Task. BigCommerce GET /v3/promotions/latest-task. |
| `promotions.importPromotionCodes` | `bigcommerce.api.promotions.importPromotionCodes` | `write` | Import Coupon Codes. BigCommerce POST /v3/promotions/{promotion_id}/import-codes. |
| `promotions.list` | `bigcommerce.api.promotions.list` | `read` | List Promotions. BigCommerce GET /v3/promotions. |
| `promotions.listCodes` | `bigcommerce.api.promotions.listCodes` | `read` | List Coupon Codes. BigCommerce GET /v3/promotions/{promotion_id}/codes. |
| `promotions.reschedulePromotionCodes` | `bigcommerce.api.promotions.reschedulePromotionCodes` | `write` | Reschedule Multiple Coupon Codes. BigCommerce PUT /v3/promotions/{promotion_id}/reschedulecodes. |
| `promotions.unarchivePromotions` | `bigcommerce.api.promotions.unarchivePromotions` | `write` | Unarchive Multiple Promotions. BigCommerce POST /v3/promotions/unarchive. |
| `promotions.update` | `bigcommerce.api.promotions.update` | `write` | Update Promotion. BigCommerce PUT /v3/promotions/{id}. |
| `promotions.updateGlobalSettings` | `bigcommerce.api.promotions.updateGlobalSettings` | `write` | Update Global Promotion Settings. BigCommerce PUT /v3/promotions/settings. |
| `redirects.create` | `bigcommerce.api.redirects.create` | `write` | Create Redirect. BigCommerce POST /v2/redirects. |
| `redirects.delete` | `bigcommerce.api.redirects.delete` | `destructive` | Delete Redirect. BigCommerce DELETE /v2/redirects/{id}. |
| `redirects.update` | `bigcommerce.api.redirects.update` | `write` | Update Redirect. BigCommerce PUT /v2/redirects/{id}. |
| `segments.addProfiles` | `bigcommerce.api.segments.addProfiles` | `write` | Add Shopper Profiles to Segment. BigCommerce POST /v3/segments/{segmentId}/shopper-profiles. |
| `segments.create` | `bigcommerce.api.segments.create` | `write` | Create Segments. BigCommerce POST /v3/segments. |
| `segments.deleteMany` | `bigcommerce.api.segments.deleteMany` | `destructive` | Delete Segments. BigCommerce DELETE /v3/segments. |
| `segments.list` | `bigcommerce.api.segments.list` | `read` | List Segments. BigCommerce GET /v3/segments. |
| `segments.listProfiles` | `bigcommerce.api.segments.listProfiles` | `read` | List Shopper Profiles in Segment. BigCommerce GET /v3/segments/{segmentId}/shopper-profiles. |
| `segments.removeProfiles` | `bigcommerce.api.segments.removeProfiles` | `destructive` | Remove Shopper Profiles from Segment. BigCommerce DELETE /v3/segments/{segmentId}/shopper-profiles. |
| `segments.updateMany` | `bigcommerce.api.segments.updateMany` | `write` | Update Segments. BigCommerce PUT /v3/segments. |
| `settings.createFaviconImage` | `bigcommerce.api.settings.createFaviconImage` | `write` | Create Favicon Image. BigCommerce POST /v3/settings/favicon/image. |
| `settings.createLogoImage` | `bigcommerce.api.settings.createLogoImage` | `write` | Create Logo Image. BigCommerce POST /v3/settings/logo/image. |
| `settings.getAnalyticsProvider` | `bigcommerce.api.settings.getAnalyticsProvider` | `read` | Get Web Analytics Provider. BigCommerce GET /v3/settings/analytics/{id}. |
| `settings.getCatalog` | `bigcommerce.api.settings.getCatalog` | `read` | Get Catalog Settings. BigCommerce GET /v3/settings/catalog. |
| `settings.getInventory` | `bigcommerce.api.settings.getInventory` | `read` | Get Inventory Settings. BigCommerce GET /v3/settings/inventory. |
| `settings.getLocale` | `bigcommerce.api.settings.getLocale` | `read` | Get Locale Settings. BigCommerce GET /v3/settings/store/locale. |
| `settings.getLogo` | `bigcommerce.api.settings.getLogo` | `read` | Get Store Logo Settings. BigCommerce GET /v3/settings/logo. |
| `settings.getRobotsTxt` | `bigcommerce.api.settings.getRobotsTxt` | `read` | Get Robots.txt Settings. BigCommerce GET /v3/settings/storefront/robotstxt. |
| `settings.getStorefrontCategory` | `bigcommerce.api.settings.getStorefrontCategory` | `read` | Get Storefront Category Settings. BigCommerce GET /v3/settings/storefront/category. |
| `settings.getStorefrontProduct` | `bigcommerce.api.settings.getStorefrontProduct` | `read` | Get Storefront Product Settings. BigCommerce GET /v3/settings/storefront/product. |
| `settings.getStorefrontSearch` | `bigcommerce.api.settings.getStorefrontSearch` | `read` | Get Storefront Search Settings. BigCommerce GET /v3/settings/storefront/search. |
| `settings.getStorefrontSecurity` | `bigcommerce.api.settings.getStorefrontSecurity` | `read` | Get Storefront Security Settings. BigCommerce GET /v3/settings/storefront/security. |
| `settings.getStorefrontSeo` | `bigcommerce.api.settings.getStorefrontSeo` | `read` | Get Storefront SEO Settings. BigCommerce GET /v3/settings/storefront/seo. |
| `settings.getStorefrontStatus` | `bigcommerce.api.settings.getStorefrontStatus` | `read` | Get Storefront Status. BigCommerce GET /v3/settings/storefront/status. |
| `settings.getStoreProfile` | `bigcommerce.api.settings.getStoreProfile` | `read` | Get Store Profile Settings. BigCommerce GET /v3/settings/store/profile. |
| `settings.listAnalyticsProviders` | `bigcommerce.api.settings.listAnalyticsProviders` | `read` | List Web Analytics Providers. BigCommerce GET /v3/settings/analytics. |
| `settings.listAvailableFilters` | `bigcommerce.api.settings.listAvailableFilters` | `read` | List Available Filters. BigCommerce GET /v3/settings/search/filters/available. |
| `settings.listEmailStatuses` | `bigcommerce.api.settings.listEmailStatuses` | `read` | Get Transactional Email Settings. BigCommerce GET /v3/settings/email-statuses. |
| `settings.listEnabledSearchFilters` | `bigcommerce.api.settings.listEnabledSearchFilters` | `read` | List Enabled Filters. BigCommerce GET /v3/settings/search/filters. |
| `settings.listFiltersContexts` | `bigcommerce.api.settings.listFiltersContexts` | `read` | List Contextual Filters. BigCommerce GET /v3/settings/search/filters/contexts. |
| `settings.listInventoryNotifications` | `bigcommerce.api.settings.listInventoryNotifications` | `read` | Get Inventory Notifications Settings. BigCommerce GET /v3/settings/inventory/notifications. |
| `settings.listMeasurementUnits` | `bigcommerce.api.settings.listMeasurementUnits` | `read` | Get Units of Measurement Settings. BigCommerce GET /v3/settings/store/units-of-measurement. |
| `settings.updateAnalyticsProvider` | `bigcommerce.api.settings.updateAnalyticsProvider` | `write` | Update Web Analytics Provider. BigCommerce PUT /v3/settings/analytics/{id}. |
| `settings.updateCatalog` | `bigcommerce.api.settings.updateCatalog` | `write` | Update Catalog Settings. BigCommerce PUT /v3/settings/catalog. |
| `settings.updateEmailStatuses` | `bigcommerce.api.settings.updateEmailStatuses` | `write` | Update Transactional Email Settings. BigCommerce PUT /v3/settings/email-statuses. |
| `settings.updateEnabledSearchFilters` | `bigcommerce.api.settings.updateEnabledSearchFilters` | `write` | Update Enabled Filters. BigCommerce PUT /v3/settings/search/filters. |
| `settings.updateInventory` | `bigcommerce.api.settings.updateInventory` | `write` | Update Inventory Settings. BigCommerce PUT /v3/settings/inventory. |
| `settings.updateInventoryNotifications` | `bigcommerce.api.settings.updateInventoryNotifications` | `write` | Update Inventory Notifications Settings. BigCommerce PUT /v3/settings/inventory/notifications. |
| `settings.updateLocale` | `bigcommerce.api.settings.updateLocale` | `write` | Update Locale Settings. BigCommerce PUT /v3/settings/store/locale. |
| `settings.updateLogo` | `bigcommerce.api.settings.updateLogo` | `write` | Update Store Logo Settings. BigCommerce PUT /v3/settings/logo. |
| `settings.updateMeasurementUnits` | `bigcommerce.api.settings.updateMeasurementUnits` | `write` | Update Units of Measurement Settings. BigCommerce PUT /v3/settings/store/units-of-measurement. |
| `settings.updateRobotsTxt` | `bigcommerce.api.settings.updateRobotsTxt` | `write` | Update Robots.txt Settings. BigCommerce PUT /v3/settings/storefront/robotstxt. |
| `settings.updateStorefrontCategory` | `bigcommerce.api.settings.updateStorefrontCategory` | `write` | Update Storefront Category Settings. BigCommerce PUT /v3/settings/storefront/category. |
| `settings.updateStorefrontProduct` | `bigcommerce.api.settings.updateStorefrontProduct` | `write` | Update Storefront Product Settings. BigCommerce PUT /v3/settings/storefront/product. |
| `settings.updateStorefrontSearch` | `bigcommerce.api.settings.updateStorefrontSearch` | `write` | Update Storefront Search Settings. BigCommerce PUT /v3/settings/storefront/search. |
| `settings.updateStorefrontSecurity` | `bigcommerce.api.settings.updateStorefrontSecurity` | `write` | Update Storefront Security Settings. BigCommerce PUT /v3/settings/storefront/security. |
| `settings.updateStorefrontSeo` | `bigcommerce.api.settings.updateStorefrontSeo` | `write` | Update Storefront SEO Settings. BigCommerce PUT /v3/settings/storefront/seo. |
| `settings.updateStorefrontStatus` | `bigcommerce.api.settings.updateStorefrontStatus` | `write` | Update Storefront Status. BigCommerce PUT /v3/settings/storefront/status. |
| `settings.updateStoreProfile` | `bigcommerce.api.settings.updateStoreProfile` | `write` | Update Store Profile Settings. BigCommerce PUT /v3/settings/store/profile. |
| `settings.upsertFiltersContexts` | `bigcommerce.api.settings.upsertFiltersContexts` | `write` | Upsert Contextual Filters. BigCommerce PUT /v3/settings/search/filters/contexts. |
| `shipping.createCarrierConnection` | `bigcommerce.api.shipping.createCarrierConnection` | `write` | Create Carrier Connection. BigCommerce POST /v2/shipping/carrier/connection. |
| `shipping.createMethod` | `bigcommerce.api.shipping.createMethod` | `write` | Create Shipping Method. BigCommerce POST /v2/shipping/zones/{zone_id}/methods. |
| `shipping.createZones` | `bigcommerce.api.shipping.createZones` | `write` | Create Shipping Zone. BigCommerce POST /v2/shipping/zones. |
| `shipping.deleteCarrierConnection` | `bigcommerce.api.shipping.deleteCarrierConnection` | `destructive` | Delete Carrier Connection. BigCommerce DELETE /v2/shipping/carrier/connection. |
| `shipping.deleteCustomsInformation` | `bigcommerce.api.shipping.deleteCustomsInformation` | `destructive` | Delete Customs Information. BigCommerce DELETE /v3/shipping/products/customs-information. |
| `shipping.deleteMethod` | `bigcommerce.api.shipping.deleteMethod` | `destructive` | Delete Shipping Method. BigCommerce DELETE /v2/shipping/zones/{zone_id}/methods/{method_id}. |
| `shipping.deleteZone` | `bigcommerce.api.shipping.deleteZone` | `destructive` | Delete Shipping Zone. BigCommerce DELETE /v2/shipping/zones/{id}. |
| `shipping.getChannelSettings` | `bigcommerce.api.shipping.getChannelSettings` | `read` | Get Shipping Settings per Channel. BigCommerce GET /v3/shipping/settings/channels/{channel_id}. |
| `shipping.getCustomsInformation` | `bigcommerce.api.shipping.getCustomsInformation` | `read` | List Customs Information. BigCommerce GET /v3/shipping/products/customs-information. |
| `shipping.getMethod` | `bigcommerce.api.shipping.getMethod` | `read` | Get Shipping Method. BigCommerce GET /v2/shipping/zones/{zone_id}/methods/{method_id}. |
| `shipping.getSettings` | `bigcommerce.api.shipping.getSettings` | `read` | Get Shipping Settings. BigCommerce GET /v3/shipping/settings. |
| `shipping.getZone` | `bigcommerce.api.shipping.getZone` | `read` | Get Shipping Zone. BigCommerce GET /v2/shipping/zones/{id}. |
| `shipping.listZoneMethods` | `bigcommerce.api.shipping.listZoneMethods` | `read` | List Shipping Methods in Zone. BigCommerce GET /v2/shipping/zones/{zone_id}/methods. |
| `shipping.listZones` | `bigcommerce.api.shipping.listZones` | `read` | List Shipping Zones. BigCommerce GET /v2/shipping/zones. |
| `shipping.updateCarrierConnection` | `bigcommerce.api.shipping.updateCarrierConnection` | `write` | Update Carrier Connection. BigCommerce PUT /v2/shipping/carrier/connection. |
| `shipping.updateChannelSettings` | `bigcommerce.api.shipping.updateChannelSettings` | `write` | Update Shipping Settings per Channel. BigCommerce PUT /v3/shipping/settings/channels/{channel_id}. |
| `shipping.updateCustomsInformation` | `bigcommerce.api.shipping.updateCustomsInformation` | `write` | Upsert Customs Information. BigCommerce PUT /v3/shipping/products/customs-information. |
| `shipping.updateMethod` | `bigcommerce.api.shipping.updateMethod` | `write` | Update Shipping Method. BigCommerce PUT /v2/shipping/zones/{zone_id}/methods/{method_id}. |
| `shipping.updateSettings` | `bigcommerce.api.shipping.updateSettings` | `write` | Update Shipping Settings. BigCommerce PUT /v3/shipping/settings. |
| `shipping.updateZone` | `bigcommerce.api.shipping.updateZone` | `write` | Update Shipping Zone. BigCommerce PUT /v2/shipping/zones/{id}. |
| `shopperProfiles.create` | `bigcommerce.api.shopperProfiles.create` | `write` | Create Shopper Profiles. BigCommerce POST /v3/shopper-profiles. |
| `shopperProfiles.delete` | `bigcommerce.api.shopperProfiles.delete` | `destructive` | Delete Shopper Profiles. BigCommerce DELETE /v3/shopper-profiles. |
| `shopperProfiles.list` | `bigcommerce.api.shopperProfiles.list` | `read` | List Shopper Profiles. BigCommerce GET /v3/shopper-profiles. |
| `shopperProfiles.listSegments` | `bigcommerce.api.shopperProfiles.listSegments` | `read` | List Segments for Shopper Profile. BigCommerce GET /v3/shopper-profiles/{shopperProfileId}/segments. |
| `sites.create` | `bigcommerce.api.sites.create` | `write` | Create Site. BigCommerce POST /v3/sites. |
| `sites.createRoute` | `bigcommerce.api.sites.createRoute` | `write` | Create Site Route. BigCommerce POST /v3/sites/{site_id}/routes. |
| `sites.delete` | `bigcommerce.api.sites.delete` | `destructive` | Delete Site. BigCommerce DELETE /v3/sites/{site_id}. |
| `sites.deleteRoute` | `bigcommerce.api.sites.deleteRoute` | `destructive` | Delete Site Route. BigCommerce DELETE /v3/sites/{site_id}/routes/{route_id}. |
| `sites.get` | `bigcommerce.api.sites.get` | `read` | Get Site. BigCommerce GET /v3/sites/{site_id}. |
| `sites.getCertificate` | `bigcommerce.api.sites.getCertificate` | `read` | Get Site’s SSL TLS Certificate Information. BigCommerce GET /v3/sites/{site_id}/certificate. |
| `sites.getRoute` | `bigcommerce.api.sites.getRoute` | `read` | Get Site Route. BigCommerce GET /v3/sites/{site_id}/routes/{route_id}. |
| `sites.list` | `bigcommerce.api.sites.list` | `read` | List Sites. BigCommerce GET /v3/sites. |
| `sites.listCertificates` | `bigcommerce.api.sites.listCertificates` | `read` | List Site Certificates. BigCommerce GET /v3/sites/certificates. |
| `sites.listRoutes` | `bigcommerce.api.sites.listRoutes` | `read` | Get Site’s Routes. BigCommerce GET /v3/sites/{site_id}/routes. |
| `sites.update` | `bigcommerce.api.sites.update` | `write` | Update Site. BigCommerce PUT /v3/sites/{site_id}. |
| `sites.updateRoute` | `bigcommerce.api.sites.updateRoute` | `write` | Update Site Route. BigCommerce PUT /v3/sites/{site_id}/routes/{route_id}. |
| `sites.updateRoutes` | `bigcommerce.api.sites.updateRoutes` | `write` | Update Site’s Routes. BigCommerce PUT /v3/sites/{site_id}/routes. |
| `sites.upsertCertificate` | `bigcommerce.api.sites.upsertCertificate` | `write` | Upsert Site’s SSL TLS Certificate Information. BigCommerce PUT /v3/sites/{site_id}/certificate. |
| `store.createMetafields` | `bigcommerce.api.store.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/store/metafields. |
| `store.deleteManyMetafields` | `bigcommerce.api.store.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/store/metafields. |
| `store.deleteMetafield` | `bigcommerce.api.store.deleteMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/store/metafields/{metafieldId}. |
| `store.get` | `bigcommerce.api.store.get` | `read` | Get Store Information. BigCommerce GET /v2/store. |
| `store.getMetafield` | `bigcommerce.api.store.getMetafield` | `read` | Get Store Metafield. BigCommerce GET /v3/store/metafields/{metafieldId}. |
| `store.listMetafields` | `bigcommerce.api.store.listMetafields` | `read` | List Store Metafields. BigCommerce GET /v3/store/metafields. |
| `store.listStaffActionLogs` | `bigcommerce.api.store.listStaffActionLogs` | `read` | List Staff Action Logs. BigCommerce GET /v3/store/stafflogs. |
| `store.listSystemLogs` | `bigcommerce.api.store.listSystemLogs` | `read` | List System Logs. BigCommerce GET /v3/store/systemlogs. |
| `store.updateMetafield` | `bigcommerce.api.store.updateMetafield` | `write` | Update Store Metafield. BigCommerce PUT /v3/store/metafields/{metafieldId}. |
| `store.updateMetafields` | `bigcommerce.api.store.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/store/metafields. |
| `storefront.createRedirectExportJob` | `bigcommerce.api.storefront.createRedirectExportJob` | `write` | Create Redirects Export Job. BigCommerce POST /v3/storefront/redirects/imex/export. |
| `storefront.createRedirectImportJob` | `bigcommerce.api.storefront.createRedirectImportJob` | `write` | Create Redirects Import Job. BigCommerce POST /v3/storefront/redirects/imex/import. |
| `storefront.deleteManyCustomTemplateAssociations` | `bigcommerce.api.storefront.deleteManyCustomTemplateAssociations` | `destructive` | Delete Custom Template Associations. BigCommerce DELETE /v3/storefront/custom-template-associations. |
| `storefront.deleteManyRedirects` | `bigcommerce.api.storefront.deleteManyRedirects` | `destructive` | Delete Redirects. BigCommerce DELETE /v3/storefront/redirects. |
| `storefront.getRedirectExportDownload` | `bigcommerce.api.storefront.getRedirectExportDownload` | `read` | Download Redirect Export. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/download. |
| `storefront.listCustomTemplateAssociations` | `bigcommerce.api.storefront.listCustomTemplateAssociations` | `read` | List Custom Template Associations. BigCommerce GET /v3/storefront/custom-template-associations. |
| `storefront.listRedirectExportEvents` | `bigcommerce.api.storefront.listRedirectExportEvents` | `read` | Open Redirect Export Event Stream. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/events. |
| `storefront.listRedirectImportEvents` | `bigcommerce.api.storefront.listRedirectImportEvents` | `read` | Open Redirect Import Event Stream. BigCommerce GET /v3/storefront/redirects/imex/import/{uuid}/events. |
| `storefront.listRedirectImportExportJobs` | `bigcommerce.api.storefront.listRedirectImportExportJobs` | `read` | List Redirect Import-Export Jobs. BigCommerce GET /v3/storefront/redirects/imex/jobs. |
| `storefront.listRedirects` | `bigcommerce.api.storefront.listRedirects` | `read` | List Redirects. BigCommerce GET /v3/storefront/redirects. |
| `storefront.upsertCustomTemplateAssociations` | `bigcommerce.api.storefront.upsertCustomTemplateAssociations` | `write` | Upsert Custom Template Associations. BigCommerce PUT /v3/storefront/custom-template-associations. |
| `storefront.upsertRedirects` | `bigcommerce.api.storefront.upsertRedirects` | `write` | Upsert Redirects. BigCommerce PUT /v3/storefront/redirects. |
| `storefrontTokens.create` | `bigcommerce.api.storefrontTokens.create` | `write` | Create a token. BigCommerce POST /v3/storefront/api-token. |
| `storefrontTokens.createCustomerImpersonation` | `bigcommerce.api.storefrontTokens.createCustomerImpersonation` | `destructive` | Create a token. BigCommerce POST /v3/storefront/api-token-customer-impersonation. |
| `storefrontTokens.createPrivate` | `bigcommerce.api.storefrontTokens.createPrivate` | `destructive` | Create a private API token. BigCommerce POST /v3/storefront/api-token-private. |
| `storefrontTokens.list` | `bigcommerce.api.storefrontTokens.list` | `read` | List tokens. BigCommerce GET /v3/storefront/api-token. |
| `storefrontTokens.listCustomerImpersonation` | `bigcommerce.api.storefrontTokens.listCustomerImpersonation` | `read` | List customer impersonation tokens. BigCommerce GET /v3/storefront/api-token-customer-impersonation. |
| `storefrontTokens.listPrivate` | `bigcommerce.api.storefrontTokens.listPrivate` | `read` | List private tokens. BigCommerce GET /v3/storefront/api-token-private. |
| `storefrontTokens.revoke` | `bigcommerce.api.storefrontTokens.revoke` | `destructive` | Revoke a token. BigCommerce DELETE /v3/storefront/api-token. |
| `storefrontTokens.revokeAll` | `bigcommerce.api.storefrontTokens.revokeAll` | `destructive` | Revoke all tokens. BigCommerce POST /v3/storefront/api-token/revoke-all. |
| `storefrontTokens.revokeAllCustomerImpersonation` | `bigcommerce.api.storefrontTokens.revokeAllCustomerImpersonation` | `destructive` | Revoke all customer impersonation tokens. BigCommerce POST /v3/storefront/api-token-customer-impersonation/revoke-all. |
| `storefrontTokens.revokeAllPrivate` | `bigcommerce.api.storefrontTokens.revokeAllPrivate` | `destructive` | Revoke all private tokens. BigCommerce POST /v3/storefront/api-token-private/revoke-all. |
| `storefrontTokens.revokeByJti` | `bigcommerce.api.storefrontTokens.revokeByJti` | `destructive` | Revoke a token by ID. BigCommerce DELETE /v3/storefront/api-token/{jti}. |
| `storefrontTokens.revokeCustomerImpersonationByJti` | `bigcommerce.api.storefrontTokens.revokeCustomerImpersonationByJti` | `destructive` | Revoke a customer impersonation token by ID. BigCommerce DELETE /v3/storefront/api-token-customer-impersonation/{jti}. |
| `storefrontTokens.revokePrivateByJti` | `bigcommerce.api.storefrontTokens.revokePrivateByJti` | `destructive` | Revoke a private token by ID. BigCommerce DELETE /v3/storefront/api-token-private/{jti}. |
| `summary.getCatalog` | `bigcommerce.api.summary.getCatalog` | `read` | Get Catalog Summary. BigCommerce GET /v3/catalog/summary. |
| `tax.createClasses` | `bigcommerce.api.tax.createClasses` | `write` | Create tax classes. BigCommerce POST /v3/tax/classes. |
| `tax.createProperties` | `bigcommerce.api.tax.createProperties` | `write` | Create Tax Properties. BigCommerce POST /v3/tax/properties. |
| `tax.createRates` | `bigcommerce.api.tax.createRates` | `write` | Create Tax Rates. BigCommerce POST /v3/tax/rates. |
| `tax.createZones` | `bigcommerce.api.tax.createZones` | `write` | Create Tax Zones. BigCommerce POST /v3/tax/zones. |
| `tax.deleteManyClasses` | `bigcommerce.api.tax.deleteManyClasses` | `destructive` | Delete tax classes. BigCommerce DELETE /v3/tax/classes. |
| `tax.deleteManyCustomers` | `bigcommerce.api.tax.deleteManyCustomers` | `destructive` | Delete Tax Customers. BigCommerce DELETE /v3/tax/customers. |
| `tax.deleteManyProductProperties` | `bigcommerce.api.tax.deleteManyProductProperties` | `destructive` | Delete Product Tax Properties. BigCommerce DELETE /v3/tax/products/properties. |
| `tax.deleteManyProperties` | `bigcommerce.api.tax.deleteManyProperties` | `destructive` | Delete Tax Properties. BigCommerce DELETE /v3/tax/properties. |
| `tax.deleteManyRates` | `bigcommerce.api.tax.deleteManyRates` | `destructive` | Delete Tax Rates. BigCommerce DELETE /v3/tax/rates. |
| `tax.deleteManyZones` | `bigcommerce.api.tax.deleteManyZones` | `destructive` | Delete Tax Zones. BigCommerce DELETE /v3/tax/zones. |
| `tax.getSettings` | `bigcommerce.api.tax.getSettings` | `read` | Get Tax Settings. BigCommerce GET /v3/tax/settings. |
| `tax.listCustomers` | `bigcommerce.api.tax.listCustomers` | `read` | List Tax Customers. BigCommerce GET /v3/tax/customers. |
| `tax.listProductsProperties` | `bigcommerce.api.tax.listProductsProperties` | `read` | List Product Tax Properties. BigCommerce GET /v3/tax/products/properties. |
| `tax.listProperties` | `bigcommerce.api.tax.listProperties` | `read` | List Tax Properties. BigCommerce GET /v3/tax/properties. |
| `tax.listRates` | `bigcommerce.api.tax.listRates` | `read` | List Tax Rates. BigCommerce GET /v3/tax/rates. |
| `tax.listZones` | `bigcommerce.api.tax.listZones` | `read` | List Tax Zones. BigCommerce GET /v3/tax/zones. |
| `tax.updateClasses` | `bigcommerce.api.tax.updateClasses` | `write` | Update tax classes. BigCommerce PUT /v3/tax/classes. |
| `tax.updateCustomers` | `bigcommerce.api.tax.updateCustomers` | `write` | Update Tax Customers. BigCommerce PUT /v3/tax/customers. |
| `tax.updateProductProperties` | `bigcommerce.api.tax.updateProductProperties` | `write` | Update Product Tax Properties. BigCommerce PUT /v3/tax/products/properties. |
| `tax.updateProperties` | `bigcommerce.api.tax.updateProperties` | `write` | Update Tax Properties. BigCommerce PUT /v3/tax/properties. |
| `tax.updateRates` | `bigcommerce.api.tax.updateRates` | `write` | Update Tax Rates. BigCommerce PUT /v3/tax/rates. |
| `tax.updateSettings` | `bigcommerce.api.tax.updateSettings` | `write` | Update Tax Settings. BigCommerce PUT /v3/tax/settings. |
| `tax.updateZones` | `bigcommerce.api.tax.updateZones` | `write` | Update Tax Zones. BigCommerce PUT /v3/tax/zones. |
| `tax.zoneCheck` | `bigcommerce.api.tax.zoneCheck` | `write` | Check Zone for Address. BigCommerce POST /v3/tax/zonecheck. |
| `taxClasses.get` | `bigcommerce.api.taxClasses.get` | `read` | Get Tax Class. BigCommerce GET /v2/tax_classes/{id}. |
| `taxClasses.list` | `bigcommerce.api.taxClasses.list` | `read` | List Tax Classes. BigCommerce GET /v2/tax_classes. |
| `themes.activateStoreTheme` | `bigcommerce.api.themes.activateStoreTheme` | `destructive` | Activate Theme. BigCommerce POST /v3/themes/actions/activate. |
| `themes.deleteStore` | `bigcommerce.api.themes.deleteStore` | `destructive` | Delete Theme. BigCommerce DELETE /v3/themes/{uuid}. |
| `themes.downloadStore` | `bigcommerce.api.themes.downloadStore` | `write` | Download Theme. BigCommerce POST /v3/themes/{uuid}/actions/download. |
| `themes.get` | `bigcommerce.api.themes.get` | `read` | Get Theme. BigCommerce GET /v3/themes/{uuid}. |
| `themes.getConfiguration` | `bigcommerce.api.themes.getConfiguration` | `read` | Get Theme Configuration. BigCommerce GET /v3/themes/{uuid}/configurations. |
| `themes.getCustomTemplates` | `bigcommerce.api.themes.getCustomTemplates` | `read` | List Custom Templates. BigCommerce GET /v3/themes/custom-templates/{version_uuid}. |
| `themes.getStoreJob` | `bigcommerce.api.themes.getStoreJob` | `read` | Get Theme Job. BigCommerce GET /v3/themes/jobs/{job_id}. |
| `themes.list` | `bigcommerce.api.themes.list` | `read` | List Themes. BigCommerce GET /v3/themes. |
| `themes.uploadStoreTheme` | `bigcommerce.api.themes.uploadStoreTheme` | `write` | Upload Theme. BigCommerce POST /v3/themes. |
| `themes.validateConfiguration` | `bigcommerce.api.themes.validateConfiguration` | `write` | Validate Theme Configuration. BigCommerce POST /v3/themes/{uuid}/configurations/validate. |
| `time.getSystemTimestamp` | `bigcommerce.api.time.getSystemTimestamp` | `read` | Get System Timestamp. BigCommerce GET /v2/time. |
| `trees.createCategories` | `bigcommerce.api.trees.createCategories` | `write` | Create Categories. BigCommerce POST /v3/catalog/trees/categories. |
| `trees.deleteCategory` | `bigcommerce.api.trees.deleteCategory` | `destructive` | Delete Category Trees. BigCommerce DELETE /v3/catalog/trees. |
| `trees.deleteManyCategories` | `bigcommerce.api.trees.deleteManyCategories` | `destructive` | Delete Categories. BigCommerce DELETE /v3/catalog/trees/categories. |
| `trees.getHierarchy` | `bigcommerce.api.trees.getHierarchy` | `read` | Get Category Tree. BigCommerce GET /v3/catalog/trees/{tree_id}/categories. |
| `trees.list` | `bigcommerce.api.trees.list` | `read` | List Category Trees. BigCommerce GET /v3/catalog/trees. |
| `trees.listAllCategories` | `bigcommerce.api.trees.listAllCategories` | `read` | List Categories. BigCommerce GET /v3/catalog/trees/categories. |
| `trees.updateCategories` | `bigcommerce.api.trees.updateCategories` | `write` | Update Categories. BigCommerce PUT /v3/catalog/trees/categories. |
| `trees.upsertCategory` | `bigcommerce.api.trees.upsertCategory` | `write` | Upsert Category Trees. BigCommerce PUT /v3/catalog/trees. |
| `variants.createMetafields` | `bigcommerce.api.variants.createMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/variants/metafields. |
| `variants.deleteManyMetafields` | `bigcommerce.api.variants.deleteManyMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/variants/metafields. |
| `variants.list` | `bigcommerce.api.variants.list` | `read` | List Variants. BigCommerce GET /v3/catalog/variants. |
| `variants.listMetafields` | `bigcommerce.api.variants.listMetafields` | `read` | List Multiple Product Variant Metafields. BigCommerce GET /v3/catalog/variants/metafields. |
| `variants.updateBatch` | `bigcommerce.api.variants.updateBatch` | `write` | Update Variants (batch). BigCommerce PUT /v3/catalog/variants. |
| `variants.updateMetafields` | `bigcommerce.api.variants.updateMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/variants/metafields. |
| `webhooks.create` | `bigcommerce.api.webhooks.create` | `write` | Create Webhook. BigCommerce POST /v3/hooks. |
| `webhooks.delete` | `bigcommerce.api.webhooks.delete` | `destructive` | Delete Webhook. BigCommerce DELETE /v3/hooks/{webhook_id}. |
| `webhooks.get` | `bigcommerce.api.webhooks.get` | `read` | Get Webhook. BigCommerce GET /v3/hooks/{webhook_id}. |
| `webhooks.getHooksAdmin` | `bigcommerce.api.webhooks.getHooksAdmin` | `read` | Get Admin Info. BigCommerce GET /v3/hooks/admin. |
| `webhooks.list` | `bigcommerce.api.webhooks.list` | `read` | List Webhooks. BigCommerce GET /v3/hooks. |
| `webhooks.update` | `bigcommerce.api.webhooks.update` | `write` | Update Webhook. BigCommerce PUT /v3/hooks/{webhook_id}. |
| `webhooks.updateHooksAdmin` | `bigcommerce.api.webhooks.updateHooksAdmin` | `write` | Upsert Email Notifications. BigCommerce PUT /v3/hooks/admin. |
| `wishlists.addItem` | `bigcommerce.api.wishlists.addItem` | `write` | Add Wishlist Item. BigCommerce POST /v3/wishlists/{wishlist_id}/items. |
| `wishlists.create` | `bigcommerce.api.wishlists.create` | `write` | Create Wishlist. BigCommerce POST /v3/wishlists. |
| `wishlists.delete` | `bigcommerce.api.wishlists.delete` | `destructive` | Delete Wishlist. BigCommerce DELETE /v3/wishlists/{wishlist_id}. |
| `wishlists.deleteItem` | `bigcommerce.api.wishlists.deleteItem` | `destructive` | Delete Wishlist Item. BigCommerce DELETE /v3/wishlists/{wishlist_id}/items/{item_id}. |
| `wishlists.get` | `bigcommerce.api.wishlists.get` | `read` | Get Wishlist. BigCommerce GET /v3/wishlists/{wishlist_id}. |
| `wishlists.list` | `bigcommerce.api.wishlists.list` | `read` | List Wishlists. BigCommerce GET /v3/wishlists. |
| `wishlists.update` | `bigcommerce.api.wishlists.update` | `write` | Update Wishlist. BigCommerce PUT /v3/wishlists/{wishlist_id}. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 160 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bigcommerce

## License

Apache-2.0
