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
| `abandonedCarts.getChannelAbandonedCartSettings` | `bigcommerce.api.abandonedCarts.getChannelAbandonedCartSettings` | `read` | Get Channel Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings/channels/{channel_id}. |
| `abandonedCarts.getGlobalAbandonedCartSettings` | `bigcommerce.api.abandonedCarts.getGlobalAbandonedCartSettings` | `read` | Get Global Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings. |
| `abandonedCarts.updateChannelAbandonedCartSettings` | `bigcommerce.api.abandonedCarts.updateChannelAbandonedCartSettings` | `write` | Update Channel Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings/channels/{channel_id}. |
| `abandonedCarts.updateGlobalAbandonedCartSettings` | `bigcommerce.api.abandonedCarts.updateGlobalAbandonedCartSettings` | `write` | Update Global Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings. |
| `banners.create` | `bigcommerce.api.banners.create` | `write` | Create Banner. BigCommerce POST /v2/banners. |
| `banners.delete` | `bigcommerce.api.banners.delete` | `destructive` | Delete Banner. BigCommerce DELETE /v2/banners/{id}. |
| `banners.deleteV2` | `bigcommerce.api.banners.deleteV2` | `destructive` | Delete All Banners. BigCommerce DELETE /v2/banners. |
| `banners.get` | `bigcommerce.api.banners.get` | `read` | Get Banner. BigCommerce GET /v2/banners/{id}. |
| `banners.getBannersCount` | `bigcommerce.api.banners.getBannersCount` | `read` | Get Count of Store Banners. BigCommerce GET /v2/banners/count. |
| `banners.list` | `bigcommerce.api.banners.list` | `read` | List Banners. BigCommerce GET /v2/banners. |
| `banners.update` | `bigcommerce.api.banners.update` | `write` | Update Banner. BigCommerce PUT /v2/banners/{id}. |
| `blog.createBlogPosts` | `bigcommerce.api.blog.createBlogPosts` | `write` | Create Blog Post. BigCommerce POST /v2/blog/posts. |
| `blog.deleteBlogPost` | `bigcommerce.api.blog.deleteBlogPost` | `destructive` | Delete Blog Post. BigCommerce DELETE /v2/blog/posts/{id}. |
| `blog.deleteBlogPosts` | `bigcommerce.api.blog.deleteBlogPosts` | `destructive` | Delete Blog Posts. BigCommerce DELETE /v2/blog/posts. |
| `blog.getBlogPost` | `bigcommerce.api.blog.getBlogPost` | `read` | Get Blog Post. BigCommerce GET /v2/blog/posts/{id}. |
| `blog.getBlogPosts` | `bigcommerce.api.blog.getBlogPosts` | `read` | List Blog Posts. BigCommerce GET /v2/blog/posts. |
| `blog.getBlogPostsCount` | `bigcommerce.api.blog.getBlogPostsCount` | `read` | Get Count of Blog Posts. BigCommerce GET /v2/blog/posts/count. |
| `blog.getBlogTags` | `bigcommerce.api.blog.getBlogTags` | `read` | List Blog Tags. BigCommerce GET /v2/blog/tags. |
| `blog.updateBlogPost` | `bigcommerce.api.blog.updateBlogPost` | `write` | Update Blog Post. BigCommerce PUT /v2/blog/posts/{id}. |
| `brands.create` | `bigcommerce.api.brands.create` | `write` | Create Brand. BigCommerce POST /v3/catalog/brands. |
| `brands.createBrandImage` | `bigcommerce.api.brands.createBrandImage` | `write` | Create Brand Image. BigCommerce POST /v3/catalog/brands/{brand_id}/image. |
| `brands.createBrandMetafield` | `bigcommerce.api.brands.createBrandMetafield` | `write` | Create Brand Metafield. BigCommerce POST /v3/catalog/brands/{brand_id}/metafields. |
| `brands.createBrandsMetafields` | `bigcommerce.api.brands.createBrandsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/brands/metafields. |
| `brands.delete` | `bigcommerce.api.brands.delete` | `destructive` | Delete Brand. BigCommerce DELETE /v3/catalog/brands/{brand_id}. |
| `brands.deleteBrandImage` | `bigcommerce.api.brands.deleteBrandImage` | `destructive` | Delete Brand Image. BigCommerce DELETE /v3/catalog/brands/{brand_id}/image. |
| `brands.deleteBrandMetafield` | `bigcommerce.api.brands.deleteBrandMetafield` | `destructive` | Delete Brand Metafield. BigCommerce DELETE /v3/catalog/brands/{brand_id}/metafields/{metafield_id}. |
| `brands.deleteBrandsMetafields` | `bigcommerce.api.brands.deleteBrandsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/brands/metafields. |
| `brands.deleteV3` | `bigcommerce.api.brands.deleteV3` | `destructive` | Delete Brands. BigCommerce DELETE /v3/catalog/brands. |
| `brands.get` | `bigcommerce.api.brands.get` | `read` | Get Brand. BigCommerce GET /v3/catalog/brands/{brand_id}. |
| `brands.getBrandMetafield` | `bigcommerce.api.brands.getBrandMetafield` | `read` | Get Brand Metafield. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields/{metafield_id}. |
| `brands.getBrandMetafields` | `bigcommerce.api.brands.getBrandMetafields` | `read` | List Brand Metafields. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields. |
| `brands.getBrandsMetafields` | `bigcommerce.api.brands.getBrandsMetafields` | `read` | List Multiple Brand Metafields. BigCommerce GET /v3/catalog/brands/metafields. |
| `brands.list` | `bigcommerce.api.brands.list` | `read` | List Brands. BigCommerce GET /v3/catalog/brands. |
| `brands.update` | `bigcommerce.api.brands.update` | `write` | Update Brand. BigCommerce PUT /v3/catalog/brands/{brand_id}. |
| `brands.updateBrandMetafield` | `bigcommerce.api.brands.updateBrandMetafield` | `write` | Update Brand Metafield. BigCommerce PUT /v3/catalog/brands/{brand_id}/metafields/{metafield_id}. |
| `brands.updateBrandsMetafields` | `bigcommerce.api.brands.updateBrandsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/brands/metafields. |
| `carts.addCartLineItems` | `bigcommerce.api.carts.addCartLineItems` | `write` | Add Cart Line Items. BigCommerce POST /v3/carts/{cartId}/items. |
| `carts.create` | `bigcommerce.api.carts.create` | `write` | Create Cart. BigCommerce POST /v3/carts. |
| `carts.createCartMetafield` | `bigcommerce.api.carts.createCartMetafield` | `write` | Create Cart Metafield. BigCommerce POST /v3/carts/{cart_id}/metafields. |
| `carts.createCartRedirectURL` | `bigcommerce.api.carts.createCartRedirectURL` | `write` | Create Cart Redirect URL. BigCommerce POST /v3/carts/{cartId}/redirect_urls. |
| `carts.createCartsMetafields` | `bigcommerce.api.carts.createCartsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/carts/metafields. |
| `carts.delete` | `bigcommerce.api.carts.delete` | `destructive` | Delete Cart. BigCommerce DELETE /v3/carts/{cartId}. |
| `carts.deleteCartLineItem` | `bigcommerce.api.carts.deleteCartLineItem` | `destructive` | Delete Cart Line Item. BigCommerce DELETE /v3/carts/{cartId}/items/{itemId}. |
| `carts.deleteCartMetafield` | `bigcommerce.api.carts.deleteCartMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/carts/{cart_id}/metafields/{metafield_id}. |
| `carts.deleteCartsMetafields` | `bigcommerce.api.carts.deleteCartsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/carts/metafields. |
| `carts.get` | `bigcommerce.api.carts.get` | `read` | Get Cart. BigCommerce GET /v3/carts/{cartId}. |
| `carts.getCartMetafield` | `bigcommerce.api.carts.getCartMetafield` | `read` | Get Cart Metafield. BigCommerce GET /v3/carts/{cart_id}/metafields/{metafield_id}. |
| `carts.getCartMetafields` | `bigcommerce.api.carts.getCartMetafields` | `read` | List Cart Metafields. BigCommerce GET /v3/carts/{cart_id}/metafields. |
| `carts.getCartsMetafields` | `bigcommerce.api.carts.getCartsMetafields` | `read` | List Cart Metafields. BigCommerce GET /v3/carts/metafields. |
| `carts.getChannelCartSettings` | `bigcommerce.api.carts.getChannelCartSettings` | `read` | Get Channel Cart Settings. BigCommerce GET /v3/carts/settings/channels/{channel_id}. |
| `carts.getGlobalCartSettings` | `bigcommerce.api.carts.getGlobalCartSettings` | `read` | Get Global Cart Settings. BigCommerce GET /v3/carts/settings. |
| `carts.update` | `bigcommerce.api.carts.update` | `write` | Update Cart. BigCommerce PUT /v3/carts/{cartId}. |
| `carts.updateCartLineItem` | `bigcommerce.api.carts.updateCartLineItem` | `write` | Update Cart Line Item. BigCommerce PUT /v3/carts/{cartId}/items/{itemId}. |
| `carts.updateCartMetafield` | `bigcommerce.api.carts.updateCartMetafield` | `write` | Update Cart Metafield. BigCommerce PUT /v3/carts/{cart_id}/metafields/{metafield_id}. |
| `carts.updateCartsMetafields` | `bigcommerce.api.carts.updateCartsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/carts/metafields. |
| `carts.updateChannelCartSettings` | `bigcommerce.api.carts.updateChannelCartSettings` | `write` | Update Channel Cart Settings. BigCommerce PUT /v3/carts/settings/channels/{channel_id}. |
| `carts.updateGlobalCartSettings` | `bigcommerce.api.carts.updateGlobalCartSettings` | `write` | Update Global Cart Settings. BigCommerce PUT /v3/carts/settings. |
| `categories.createCategoriesMetafields` | `bigcommerce.api.categories.createCategoriesMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/categories/metafields. |
| `categories.createCategoryImage` | `bigcommerce.api.categories.createCategoryImage` | `write` | Create Category Image. BigCommerce POST /v3/catalog/categories/{category_id}/image. |
| `categories.createCategoryMetafield` | `bigcommerce.api.categories.createCategoryMetafield` | `write` | Create Category Metafield. BigCommerce POST /v3/catalog/categories/{category_id}/metafields. |
| `categories.deleteCategoriesMetafields` | `bigcommerce.api.categories.deleteCategoriesMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/categories/metafields. |
| `categories.deleteCategoryImage` | `bigcommerce.api.categories.deleteCategoryImage` | `destructive` | Delete Category Image. BigCommerce DELETE /v3/catalog/categories/{category_id}/image. |
| `categories.deleteCategoryMetafield` | `bigcommerce.api.categories.deleteCategoryMetafield` | `destructive` | Delete Category Metafield. BigCommerce DELETE /v3/catalog/categories/{category_id}/metafields/{metafield_id}. |
| `categories.getCategoriesMetafields` | `bigcommerce.api.categories.getCategoriesMetafields` | `read` | List Multiple Category Metafields. BigCommerce GET /v3/catalog/categories/metafields. |
| `categories.getCategoryMetafield` | `bigcommerce.api.categories.getCategoryMetafield` | `read` | Get Category Metafield. BigCommerce GET /v3/catalog/categories/{category_id}/metafields/{metafield_id}. |
| `categories.getCategoryMetafields` | `bigcommerce.api.categories.getCategoryMetafields` | `read` | List Category Metafields. BigCommerce GET /v3/catalog/categories/{category_id}/metafields. |
| `categories.getCategorySortOrders` | `bigcommerce.api.categories.getCategorySortOrders` | `read` | Get Product Sort Order. BigCommerce GET /v3/catalog/categories/{category_id}/products/sort-order. |
| `categories.updateCategoriesMetafields` | `bigcommerce.api.categories.updateCategoriesMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/categories/metafields. |
| `categories.updateCategoryMetafield` | `bigcommerce.api.categories.updateCategoryMetafield` | `write` | Update Category Metafield. BigCommerce PUT /v3/catalog/categories/{category_id}/metafields/{metafield_id}. |
| `categories.updateCategorySortOrders` | `bigcommerce.api.categories.updateCategorySortOrders` | `write` | Update Product Sort Order. BigCommerce PUT /v3/catalog/categories/{category_id}/products/sort-order. |
| `channels.create` | `bigcommerce.api.channels.create` | `write` | Create Channel. BigCommerce POST /v3/channels. |
| `channels.createChannelListings` | `bigcommerce.api.channels.createChannelListings` | `write` | Create Channel Listings. BigCommerce POST /v3/channels/{channel_id}/listings. |
| `channels.createChannelMenus` | `bigcommerce.api.channels.createChannelMenus` | `write` | Create Channel Menus. BigCommerce POST /v3/channels/{channel_id}/channel-menus. |
| `channels.createChannelMetafield` | `bigcommerce.api.channels.createChannelMetafield` | `write` | Create Channel Metafield. BigCommerce POST /v3/channels/{channel_id}/metafields. |
| `channels.createChannelSite` | `bigcommerce.api.channels.createChannelSite` | `write` | Create Channel Site. BigCommerce POST /v3/channels/{channel_id}/site. |
| `channels.createChannelsMetafields` | `bigcommerce.api.channels.createChannelsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/channels/metafields. |
| `channels.createMultipleChannelsCurrencyAssignments` | `bigcommerce.api.channels.createMultipleChannelsCurrencyAssignments` | `write` | Create Multiple Channels Currency Assignments. BigCommerce POST /v3/channels/currency-assignments. |
| `channels.createSingleChannelCurrencyAssignments` | `bigcommerce.api.channels.createSingleChannelCurrencyAssignments` | `write` | Create Channel Currency Assignments. BigCommerce POST /v3/channels/{channel_id}/currency-assignments. |
| `channels.deleteChannelMenus` | `bigcommerce.api.channels.deleteChannelMenus` | `destructive` | Delete Channel Menus. BigCommerce DELETE /v3/channels/{channel_id}/channel-menus. |
| `channels.deleteChannelMetafield` | `bigcommerce.api.channels.deleteChannelMetafield` | `destructive` | Delete Channel Metafield. BigCommerce DELETE /v3/channels/{channel_id}/metafields/{metafield_id}. |
| `channels.deleteChannelSite` | `bigcommerce.api.channels.deleteChannelSite` | `destructive` | Delete Channel Site. BigCommerce DELETE /v3/channels/{channel_id}/site. |
| `channels.deleteChannelsMetafields` | `bigcommerce.api.channels.deleteChannelsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/channels/metafields. |
| `channels.deleteCheckoutUrl` | `bigcommerce.api.channels.deleteCheckoutUrl` | `destructive` | Delete Siteʼs Checkout URL. BigCommerce DELETE /v3/channels/{channel_id}/site/checkout-url. |
| `channels.deleteSingleChannelCurrencyAssignments` | `bigcommerce.api.channels.deleteSingleChannelCurrencyAssignments` | `destructive` | Delete Channel Currency Assignments. BigCommerce DELETE /v3/channels/{channel_id}/currency-assignments. |
| `channels.get` | `bigcommerce.api.channels.get` | `read` | Get Channel. BigCommerce GET /v3/channels/{channel_id}. |
| `channels.getAllCurrencyAssignments` | `bigcommerce.api.channels.getAllCurrencyAssignments` | `read` | List Channels Currency Assignments. BigCommerce GET /v3/channels/currency-assignments. |
| `channels.getChannelActiveTheme` | `bigcommerce.api.channels.getChannelActiveTheme` | `read` | Get Channel Active Theme. BigCommerce GET /v3/channels/{channel_id}/active-theme. |
| `channels.getChannelListing` | `bigcommerce.api.channels.getChannelListing` | `read` | Get Channel Listing. BigCommerce GET /v3/channels/{channel_id}/listings/{listing_id}. |
| `channels.getChannelListings` | `bigcommerce.api.channels.getChannelListings` | `read` | List Channel Listings. BigCommerce GET /v3/channels/{channel_id}/listings. |
| `channels.getChannelMenus` | `bigcommerce.api.channels.getChannelMenus` | `read` | List Channel Menus. BigCommerce GET /v3/channels/{channel_id}/channel-menus. |
| `channels.getChannelMetafield` | `bigcommerce.api.channels.getChannelMetafield` | `read` | Get Channel Metafield. BigCommerce GET /v3/channels/{channel_id}/metafields/{metafield_id}. |
| `channels.getChannelMetafields` | `bigcommerce.api.channels.getChannelMetafields` | `read` | List Channel Metafields. BigCommerce GET /v3/channels/{channel_id}/metafields. |
| `channels.getChannelSite` | `bigcommerce.api.channels.getChannelSite` | `read` | Get Channel Site. BigCommerce GET /v3/channels/{channel_id}/site. |
| `channels.getChannelsMetafields` | `bigcommerce.api.channels.getChannelsMetafields` | `read` | List Channel Metafields. BigCommerce GET /v3/channels/metafields. |
| `channels.getSingleChannelCurrencyAssignments` | `bigcommerce.api.channels.getSingleChannelCurrencyAssignments` | `read` | List Channel Currency Assignments. BigCommerce GET /v3/channels/{channel_id}/currency-assignments. |
| `channels.list` | `bigcommerce.api.channels.list` | `read` | List Channels. BigCommerce GET /v3/channels. |
| `channels.update` | `bigcommerce.api.channels.update` | `write` | Update Channel. BigCommerce PUT /v3/channels/{channel_id}. |
| `channels.updateChannelListings` | `bigcommerce.api.channels.updateChannelListings` | `write` | Update Channel Listings. BigCommerce PUT /v3/channels/{channel_id}/listings. |
| `channels.updateChannelMetafield` | `bigcommerce.api.channels.updateChannelMetafield` | `write` | Update Channel Metafield. BigCommerce PUT /v3/channels/{channel_id}/metafields/{metafield_id}. |
| `channels.updateChannelSite` | `bigcommerce.api.channels.updateChannelSite` | `write` | Update Channel Site. BigCommerce PUT /v3/channels/{channel_id}/site. |
| `channels.updateChannelsMetafields` | `bigcommerce.api.channels.updateChannelsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/channels/metafields. |
| `channels.updateCheckoutUrl` | `bigcommerce.api.channels.updateCheckoutUrl` | `write` | Upsert Siteʼs Checkout URL. BigCommerce PUT /v3/channels/{channel_id}/site/checkout-url. |
| `channels.updateMultipleChannelsCurrencyAssignments` | `bigcommerce.api.channels.updateMultipleChannelsCurrencyAssignments` | `write` | Update Multiple Channels Currency Assignments. BigCommerce PUT /v3/channels/currency-assignments. |
| `channels.updateSingleChannelCurrencyAssignments` | `bigcommerce.api.channels.updateSingleChannelCurrencyAssignments` | `write` | Update Channel Currency Assignments. BigCommerce PUT /v3/channels/{channel_id}/currency-assignments. |
| `checkouts.addCheckoutBillingAddress` | `bigcommerce.api.checkouts.addCheckoutBillingAddress` | `write` | Add Checkout Billing Address. BigCommerce POST /v3/checkouts/{checkoutId}/billing-address. |
| `checkouts.addCheckoutConsignment` | `bigcommerce.api.checkouts.addCheckoutConsignment` | `write` | Add Consignment to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/consignments. |
| `checkouts.addCheckoutCoupon` | `bigcommerce.api.checkouts.addCheckoutCoupon` | `write` | Add Coupon to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/coupons. |
| `checkouts.addCheckoutDiscount` | `bigcommerce.api.checkouts.addCheckoutDiscount` | `write` | Add Discount to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/discounts. |
| `checkouts.checkoutsFeesByCheckoutIdDelete` | `bigcommerce.api.checkouts.checkoutsFeesByCheckoutIdDelete` | `destructive` | Delete Order Level Fees from Checkout. BigCommerce DELETE /v3/checkouts/{checkoutId}/fees. |
| `checkouts.checkoutsFeesByCheckoutIdPost` | `bigcommerce.api.checkouts.checkoutsFeesByCheckoutIdPost` | `write` | Add Order Level Fees to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/fees. |
| `checkouts.checkoutsFeesByCheckoutIdPut` | `bigcommerce.api.checkouts.checkoutsFeesByCheckoutIdPut` | `write` | Update Order Level Fees in Checkout. BigCommerce PUT /v3/checkouts/{checkoutId}/fees. |
| `checkouts.createCheckoutToken` | `bigcommerce.api.checkouts.createCheckoutToken` | `write` | Create Checkout Token. BigCommerce POST /v3/checkouts/{checkoutId}/token. |
| `checkouts.createOrder` | `bigcommerce.api.checkouts.createOrder` | `destructive` | Create Order. BigCommerce POST /v3/checkouts/{checkoutId}/orders. |
| `checkouts.deleteCheckoutConsignment` | `bigcommerce.api.checkouts.deleteCheckoutConsignment` | `destructive` | Delete Checkout Consignment. BigCommerce DELETE /v3/checkouts/{checkoutId}/consignments/{consignmentId}. |
| `checkouts.deleteCheckoutCoupon` | `bigcommerce.api.checkouts.deleteCheckoutCoupon` | `destructive` | Delete Checkout Coupon. BigCommerce DELETE /v3/checkouts/{checkoutId}/coupons/{couponCode}. |
| `checkouts.get` | `bigcommerce.api.checkouts.get` | `read` | Get Checkout. BigCommerce GET /v3/checkouts/{checkoutId}. |
| `checkouts.getChannelCheckoutSettings` | `bigcommerce.api.checkouts.getChannelCheckoutSettings` | `read` | Get Channel-Specific Checkout Settings. BigCommerce GET /v3/checkouts/settings/channels/{channelId}. |
| `checkouts.getCheckoutSettings` | `bigcommerce.api.checkouts.getCheckoutSettings` | `read` | Get Checkout Settings. BigCommerce GET /v3/checkouts/settings. |
| `checkouts.putChannelCheckoutSettings` | `bigcommerce.api.checkouts.putChannelCheckoutSettings` | `write` | Update Channel-Specific Checkout Settings. BigCommerce PUT /v3/checkouts/settings/channels/{channelId}. |
| `checkouts.update` | `bigcommerce.api.checkouts.update` | `write` | Update Customer Messages. BigCommerce PUT /v3/checkouts/{checkoutId}. |
| `checkouts.updateCheckoutBillingAddress` | `bigcommerce.api.checkouts.updateCheckoutBillingAddress` | `write` | Update Checkout Billing Address. BigCommerce PUT /v3/checkouts/{checkoutId}/billing-address/{addressId}. |
| `checkouts.updateCheckoutConsignment` | `bigcommerce.api.checkouts.updateCheckoutConsignment` | `write` | Update Checkout Consignment. BigCommerce PUT /v3/checkouts/{checkoutId}/consignments/{consignmentId}. |
| `checkouts.updateCheckoutSettings` | `bigcommerce.api.checkouts.updateCheckoutSettings` | `write` | Update Checkout Settings. BigCommerce PUT /v3/checkouts/settings. |
| `content.createPages` | `bigcommerce.api.content.createPages` | `write` | Create Pages. BigCommerce POST /v3/content/pages. |
| `content.createPageWidgets` | `bigcommerce.api.content.createPageWidgets` | `write` | Publish or Overwrite Page Content. BigCommerce POST /v3/content/page-widgets. |
| `content.createPlacement` | `bigcommerce.api.content.createPlacement` | `write` | Create Placement. BigCommerce POST /v3/content/placements. |
| `content.createScript` | `bigcommerce.api.content.createScript` | `write` | Create Script. BigCommerce POST /v3/content/scripts. |
| `content.createWidget` | `bigcommerce.api.content.createWidget` | `write` | Create Widget. BigCommerce POST /v3/content/widgets. |
| `content.createWidgetTemplate` | `bigcommerce.api.content.createWidgetTemplate` | `write` | Create Widget Template. BigCommerce POST /v3/content/widget-templates. |
| `content.deletePage` | `bigcommerce.api.content.deletePage` | `destructive` | Delete Page. BigCommerce DELETE /v3/content/pages/{pageId}. |
| `content.deletePages` | `bigcommerce.api.content.deletePages` | `destructive` | Delete Pages. BigCommerce DELETE /v3/content/pages. |
| `content.deletePlacement` | `bigcommerce.api.content.deletePlacement` | `destructive` | Delete Placement. BigCommerce DELETE /v3/content/placements/{uuid}. |
| `content.deleteScript` | `bigcommerce.api.content.deleteScript` | `destructive` | Delete Script. BigCommerce DELETE /v3/content/scripts/{uuid}. |
| `content.deleteWidget` | `bigcommerce.api.content.deleteWidget` | `destructive` | Delete Widget. BigCommerce DELETE /v3/content/widgets/{uuid}. |
| `content.deleteWidgetTemplate` | `bigcommerce.api.content.deleteWidgetTemplate` | `destructive` | Delete Widget Template. BigCommerce DELETE /v3/content/widget-templates/{uuid}. |
| `content.getContentRegions` | `bigcommerce.api.content.getContentRegions` | `read` | List Theme Regions. BigCommerce GET /v3/content/regions. |
| `content.getPage` | `bigcommerce.api.content.getPage` | `read` | Get Page. BigCommerce GET /v3/content/pages/{pageId}. |
| `content.getPages` | `bigcommerce.api.content.getPages` | `read` | List Pages. BigCommerce GET /v3/content/pages. |
| `content.getPageWidgets` | `bigcommerce.api.content.getPageWidgets` | `read` | Get Page Snapshot. BigCommerce GET /v3/content/page-widgets. |
| `content.getPlacement` | `bigcommerce.api.content.getPlacement` | `read` | Get Placement. BigCommerce GET /v3/content/placements/{uuid}. |
| `content.getPlacements` | `bigcommerce.api.content.getPlacements` | `read` | List Placements. BigCommerce GET /v3/content/placements. |
| `content.getScript` | `bigcommerce.api.content.getScript` | `read` | Get Script. BigCommerce GET /v3/content/scripts/{uuid}. |
| `content.getScripts` | `bigcommerce.api.content.getScripts` | `read` | List Scripts. BigCommerce GET /v3/content/scripts. |
| `content.getWidget` | `bigcommerce.api.content.getWidget` | `read` | Get Widget. BigCommerce GET /v3/content/widgets/{uuid}. |
| `content.getWidgets` | `bigcommerce.api.content.getWidgets` | `read` | List Widgets. BigCommerce GET /v3/content/widgets. |
| `content.getWidgetTemplate` | `bigcommerce.api.content.getWidgetTemplate` | `read` | Get Widget Template. BigCommerce GET /v3/content/widget-templates/{uuid}. |
| `content.getWidgetTemplates` | `bigcommerce.api.content.getWidgetTemplates` | `read` | List Widget Templates. BigCommerce GET /v3/content/widget-templates. |
| `content.previewWidget` | `bigcommerce.api.content.previewWidget` | `write` | Render Widget Template. BigCommerce POST /v3/content/widget-templates/{uuid}/preview. |
| `content.updatePage` | `bigcommerce.api.content.updatePage` | `write` | Update Page. BigCommerce PUT /v3/content/pages/{pageId}. |
| `content.updatePages` | `bigcommerce.api.content.updatePages` | `write` | Update Pages. BigCommerce PUT /v3/content/pages. |
| `content.updatePlacement` | `bigcommerce.api.content.updatePlacement` | `write` | Update Placement. BigCommerce PUT /v3/content/placements/{uuid}. |
| `content.updateScript` | `bigcommerce.api.content.updateScript` | `write` | Update Script. BigCommerce PUT /v3/content/scripts/{uuid}. |
| `content.updateWidget` | `bigcommerce.api.content.updateWidget` | `write` | Update Widget. BigCommerce PUT /v3/content/widgets/{uuid}. |
| `content.updateWidgetTemplate` | `bigcommerce.api.content.updateWidgetTemplate` | `write` | Update Widget Template. BigCommerce PUT /v3/content/widget-templates/{uuid}. |
| `countries.get` | `bigcommerce.api.countries.get` | `read` | Get Country. BigCommerce GET /v2/countries/{id}. |
| `countries.getCountriesCount` | `bigcommerce.api.countries.getCountriesCount` | `read` | Get Count of Countries. BigCommerce GET /v2/countries/count. |
| `countries.getCountryState` | `bigcommerce.api.countries.getCountryState` | `read` | Get Countryʼs State. BigCommerce GET /v2/countries/{country_id}/states/{id}. |
| `countries.getCountryStates` | `bigcommerce.api.countries.getCountryStates` | `read` | List Countryʼs States. BigCommerce GET /v2/countries/{country_id}/states. |
| `countries.getCountryStatesCount` | `bigcommerce.api.countries.getCountryStatesCount` | `read` | Get Count of Country’s States. BigCommerce GET /v2/countries/{country_id}/states/count. |
| `countries.getStates` | `bigcommerce.api.countries.getStates` | `read` | List States. BigCommerce GET /v2/countries/states. |
| `countries.getStatesCount` | `bigcommerce.api.countries.getStatesCount` | `read` | Get Count of States. BigCommerce GET /v2/countries/states/count. |
| `countries.list` | `bigcommerce.api.countries.list` | `read` | List Countries. BigCommerce GET /v2/countries. |
| `coupons.create` | `bigcommerce.api.coupons.create` | `write` | Create Coupon. BigCommerce POST /v2/coupons. |
| `coupons.delete` | `bigcommerce.api.coupons.delete` | `destructive` | Delete Coupon. BigCommerce DELETE /v2/coupons/{id}. |
| `coupons.deleteV2` | `bigcommerce.api.coupons.deleteV2` | `destructive` | Delete All Coupons. BigCommerce DELETE /v2/coupons. |
| `coupons.getCouponsCount` | `bigcommerce.api.coupons.getCouponsCount` | `read` | Get Count of Coupons. BigCommerce GET /v2/coupons/count. |
| `coupons.list` | `bigcommerce.api.coupons.list` | `read` | List Coupons. BigCommerce GET /v2/coupons. |
| `coupons.update` | `bigcommerce.api.coupons.update` | `write` | Update Coupon. BigCommerce PUT /v2/coupons/{id}. |
| `currencies.create` | `bigcommerce.api.currencies.create` | `write` | Create Currency. BigCommerce POST /v2/currencies. |
| `currencies.delete` | `bigcommerce.api.currencies.delete` | `destructive` | Delete Currency. BigCommerce DELETE /v2/currencies/{id}. |
| `currencies.deleteV2` | `bigcommerce.api.currencies.deleteV2` | `destructive` | Delete All Currencies. BigCommerce DELETE /v2/currencies. |
| `currencies.get` | `bigcommerce.api.currencies.get` | `read` | Get Currency. BigCommerce GET /v2/currencies/{id}. |
| `currencies.list` | `bigcommerce.api.currencies.list` | `read` | List Currencies. BigCommerce GET /v2/currencies. |
| `currencies.update` | `bigcommerce.api.currencies.update` | `write` | Update Currency. BigCommerce PUT /v2/currencies/{id}. |
| `customerGroups.create` | `bigcommerce.api.customerGroups.create` | `write` | Create Customer Group. BigCommerce POST /v2/customer_groups. |
| `customerGroups.delete` | `bigcommerce.api.customerGroups.delete` | `destructive` | Delete Customer Group. BigCommerce DELETE /v2/customer_groups/{customer_group_id}. |
| `customerGroups.get` | `bigcommerce.api.customerGroups.get` | `read` | Get Customer Group. BigCommerce GET /v2/customer_groups/{customer_group_id}. |
| `customerGroups.getCustomerGroupsCount` | `bigcommerce.api.customerGroups.getCustomerGroupsCount` | `read` | Get Count of Customer Groups. BigCommerce GET /v2/customer_groups/count. |
| `customerGroups.list` | `bigcommerce.api.customerGroups.list` | `read` | List Customer Groups. BigCommerce GET /v2/customer_groups. |
| `customerGroups.update` | `bigcommerce.api.customerGroups.update` | `write` | Update Customer Group. BigCommerce PUT /v2/customer_groups/{customer_group_id}. |
| `customers.create` | `bigcommerce.api.customers.create` | `write` | Create Customers. BigCommerce POST /v3/customers. |
| `customers.createCustomerMetafields` | `bigcommerce.api.customers.createCustomerMetafields` | `write` | Create Customer Metafields. BigCommerce POST /v3/customers/{customerId}/metafields. |
| `customers.createCustomersAddresses` | `bigcommerce.api.customers.createCustomersAddresses` | `write` | Create Customer Address. BigCommerce POST /v3/customers/addresses. |
| `customers.createCustomersAttributes` | `bigcommerce.api.customers.createCustomersAttributes` | `write` | Create Customer Attribute. BigCommerce POST /v3/customers/attributes. |
| `customers.createCustomersMetafields` | `bigcommerce.api.customers.createCustomersMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/customers/metafields. |
| `customers.createSubscriber` | `bigcommerce.api.customers.createSubscriber` | `write` | Create Subscriber. BigCommerce POST /v3/customers/subscribers. |
| `customers.delete` | `bigcommerce.api.customers.delete` | `destructive` | Delete Customers. BigCommerce DELETE /v3/customers. |
| `customers.deleteCustomerMetafieldsId` | `bigcommerce.api.customers.deleteCustomerMetafieldsId` | `destructive` | Delete Customer Metafield. BigCommerce DELETE /v3/customers/{customerId}/metafields/{metafieldId}. |
| `customers.deleteCustomersAddresses` | `bigcommerce.api.customers.deleteCustomersAddresses` | `destructive` | Delete Customer Address. BigCommerce DELETE /v3/customers/addresses. |
| `customers.deleteCustomersAttributes` | `bigcommerce.api.customers.deleteCustomersAttributes` | `destructive` | Delete Customer Attributes. BigCommerce DELETE /v3/customers/attributes. |
| `customers.deleteCustomersAttributeValues` | `bigcommerce.api.customers.deleteCustomersAttributeValues` | `destructive` | Delete Customer Attribute Values. BigCommerce DELETE /v3/customers/attribute-values. |
| `customers.deleteCustomersMetafields` | `bigcommerce.api.customers.deleteCustomersMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/customers/metafields. |
| `customers.deleteSubscriber` | `bigcommerce.api.customers.deleteSubscriber` | `destructive` | Delete Subscriber. BigCommerce DELETE /v3/customers/subscribers/{subscriber_id}. |
| `customers.deleteSubscribers` | `bigcommerce.api.customers.deleteSubscribers` | `destructive` | Delete Subscribers. BigCommerce DELETE /v3/customers/subscribers. |
| `customers.getAllCustomersMetafields` | `bigcommerce.api.customers.getAllCustomersMetafields` | `read` | List Customer Metafields. BigCommerce GET /v3/customers/metafields. |
| `customers.getCustomerConsent` | `bigcommerce.api.customers.getCustomerConsent` | `read` | Get Customer Consent. BigCommerce GET /v3/customers/{customerId}/consent. |
| `customers.getCustomersAddresses` | `bigcommerce.api.customers.getCustomersAddresses` | `read` | List Customer Addresses. BigCommerce GET /v3/customers/addresses. |
| `customers.getCustomersAttributes` | `bigcommerce.api.customers.getCustomersAttributes` | `read` | List Customer Attributes. BigCommerce GET /v3/customers/attributes. |
| `customers.getCustomersAttributeValues` | `bigcommerce.api.customers.getCustomersAttributeValues` | `read` | List Customer Attribute Values. BigCommerce GET /v3/customers/attribute-values. |
| `customers.getCustomersFormFieldValues` | `bigcommerce.api.customers.getCustomersFormFieldValues` | `read` | List Customer Form Field Values. BigCommerce GET /v3/customers/form-field-values. |
| `customers.getCustomersMetafields` | `bigcommerce.api.customers.getCustomersMetafields` | `read` | List Customer Metafields. BigCommerce GET /v3/customers/{customerId}/metafields. |
| `customers.getCustomersSettings` | `bigcommerce.api.customers.getCustomersSettings` | `read` | Get Customer Settings. BigCommerce GET /v3/customers/settings. |
| `customers.getCustomersSettingsChannel` | `bigcommerce.api.customers.getCustomersSettingsChannel` | `read` | Get Customer Settings per Channel. BigCommerce GET /v3/customers/settings/channels/{channel_id}. |
| `customers.getCustomerStoredInstruments` | `bigcommerce.api.customers.getCustomerStoredInstruments` | `read` | List Stored Instruments. BigCommerce GET /v3/customers/{customerId}/stored-instruments. |
| `customers.getMetafieldsCustomerId` | `bigcommerce.api.customers.getMetafieldsCustomerId` | `read` | Get Customer Metafield. BigCommerce GET /v3/customers/{customerId}/metafields/{metafieldId}. |
| `customers.getSubscriber` | `bigcommerce.api.customers.getSubscriber` | `read` | Get Subscriber. BigCommerce GET /v3/customers/subscribers/{subscriber_id}. |
| `customers.getSubscribers` | `bigcommerce.api.customers.getSubscribers` | `read` | List Subscribers. BigCommerce GET /v3/customers/subscribers. |
| `customers.list` | `bigcommerce.api.customers.list` | `read` | List Customers. BigCommerce GET /v3/customers. |
| `customers.updateBatch` | `bigcommerce.api.customers.updateBatch` | `write` | Update Customers. BigCommerce PUT /v3/customers. |
| `customers.updateCustomerConsent` | `bigcommerce.api.customers.updateCustomerConsent` | `write` | Update Customer Consent. BigCommerce PUT /v3/customers/{customerId}/consent. |
| `customers.updateCustomerMetafield` | `bigcommerce.api.customers.updateCustomerMetafield` | `write` | Update Metafield. BigCommerce PUT /v3/customers/{customerId}/metafields/{metafieldId}. |
| `customers.updateCustomersAddresses` | `bigcommerce.api.customers.updateCustomersAddresses` | `write` | Update Customer Address. BigCommerce PUT /v3/customers/addresses. |
| `customers.updateCustomersAttributes` | `bigcommerce.api.customers.updateCustomersAttributes` | `write` | Update Customer Attribute. BigCommerce PUT /v3/customers/attributes. |
| `customers.updateCustomersMetafields` | `bigcommerce.api.customers.updateCustomersMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/customers/metafields. |
| `customers.updateCustomersSettings` | `bigcommerce.api.customers.updateCustomersSettings` | `write` | Update Customer Settings. BigCommerce PUT /v3/customers/settings. |
| `customers.updateCustomersSettingsChannel` | `bigcommerce.api.customers.updateCustomersSettingsChannel` | `write` | Update Customer Settings per Channel. BigCommerce PUT /v3/customers/settings/channels/{channel_id}. |
| `customers.updateSubscriber` | `bigcommerce.api.customers.updateSubscriber` | `write` | Update Subscriber. BigCommerce PUT /v3/customers/subscribers/{subscriber_id}. |
| `customers.upsertCustomersAttributeValues` | `bigcommerce.api.customers.upsertCustomersAttributeValues` | `write` | Upsert Customer Attribute Values. BigCommerce PUT /v3/customers/attribute-values. |
| `customers.validateCustomerCredentials` | `bigcommerce.api.customers.validateCustomerCredentials` | `write` | Validate Customer Credentials. BigCommerce POST /v3/customers/validate-credentials. |
| `giftCertificates.create` | `bigcommerce.api.giftCertificates.create` | `write` | Create Gift Certificate. BigCommerce POST /v2/gift_certificates. |
| `giftCertificates.delete` | `bigcommerce.api.giftCertificates.delete` | `destructive` | Delete Gift Certificate. BigCommerce DELETE /v2/gift_certificates/{id}. |
| `giftCertificates.deleteV2` | `bigcommerce.api.giftCertificates.deleteV2` | `destructive` | Delete All Gift Certificates. BigCommerce DELETE /v2/gift_certificates. |
| `giftCertificates.get` | `bigcommerce.api.giftCertificates.get` | `read` | Get Gift Certificate. BigCommerce GET /v2/gift_certificates/{id}. |
| `giftCertificates.list` | `bigcommerce.api.giftCertificates.list` | `read` | List Gift Certificates. BigCommerce GET /v2/gift_certificates. |
| `giftCertificates.update` | `bigcommerce.api.giftCertificates.update` | `write` | Update Gift Certificate. BigCommerce PUT /v2/gift_certificates/{id}. |
| `inventory.createLocationMetafield` | `bigcommerce.api.inventory.createLocationMetafield` | `write` | Create Metafield. BigCommerce POST /v3/inventory/locations/{location_id}/metafields. |
| `inventory.createLocations` | `bigcommerce.api.inventory.createLocations` | `write` | Create Locations. BigCommerce POST /v3/inventory/locations. |
| `inventory.createLocationsMetafields` | `bigcommerce.api.inventory.createLocationsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/inventory/locations/metafields. |
| `inventory.deleteLocationMetafield` | `bigcommerce.api.inventory.deleteLocationMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/inventory/locations/{location_id}/metafields/{metafield_id}. |
| `inventory.deleteLocations` | `bigcommerce.api.inventory.deleteLocations` | `destructive` | Delete Locations. BigCommerce DELETE /v3/inventory/locations. |
| `inventory.deleteLocationsMetafields` | `bigcommerce.api.inventory.deleteLocationsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/inventory/locations/metafields. |
| `inventory.getInventoryItems` | `bigcommerce.api.inventory.getInventoryItems` | `read` | List Inventory at Locations. BigCommerce GET /v3/inventory/items. |
| `inventory.getLocationInventoryItems` | `bigcommerce.api.inventory.getLocationInventoryItems` | `read` | Get Inventory at Location. BigCommerce GET /v3/inventory/locations/{location_id}/items. |
| `inventory.getLocationMetafield` | `bigcommerce.api.inventory.getLocationMetafield` | `read` | Get Metafield. BigCommerce GET /v3/inventory/locations/{location_id}/metafields/{metafield_id}. |
| `inventory.getLocationMetafields` | `bigcommerce.api.inventory.getLocationMetafields` | `read` | List Metafields. BigCommerce GET /v3/inventory/locations/{location_id}/metafields. |
| `inventory.getLocations` | `bigcommerce.api.inventory.getLocations` | `read` | List Locations. BigCommerce GET /v3/inventory/locations. |
| `inventory.getLocationsMetafields` | `bigcommerce.api.inventory.getLocationsMetafields` | `read` | List Metafields. BigCommerce GET /v3/inventory/locations/metafields. |
| `inventory.postRelativeAdjustment` | `bigcommerce.api.inventory.postRelativeAdjustment` | `write` | Relative Adjustment. BigCommerce POST /v3/inventory/adjustments/relative. |
| `inventory.putAbsoluteAdjustment` | `bigcommerce.api.inventory.putAbsoluteAdjustment` | `write` | Absolute Adjustment. BigCommerce PUT /v3/inventory/adjustments/absolute. |
| `inventory.putLocationInventoryItems` | `bigcommerce.api.inventory.putLocationInventoryItems` | `write` | Update Inventory Settings for Location. BigCommerce PUT /v3/inventory/locations/{location_id}/items. |
| `inventory.updateLocationMetafield` | `bigcommerce.api.inventory.updateLocationMetafield` | `write` | Update Metafield. BigCommerce PUT /v3/inventory/locations/{location_id}/metafields/{metafield_id}. |
| `inventory.updateLocations` | `bigcommerce.api.inventory.updateLocations` | `write` | Update Locations. BigCommerce PUT /v3/inventory/locations. |
| `inventory.updateLocationsMetafields` | `bigcommerce.api.inventory.updateLocationsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/inventory/locations/metafields. |
| `marketing.createAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.createAbandonedCartEmailTemplate` | `write` | Create Abandoned Cart Email Template. BigCommerce POST /v3/marketing/abandoned-cart-emails. |
| `marketing.deleteAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.deleteAbandonedCartEmailTemplate` | `destructive` | Delete Email Template. BigCommerce DELETE /v3/marketing/abandoned-cart-emails/{id}. |
| `marketing.deleteEmailTemplateOverride` | `bigcommerce.api.marketing.deleteEmailTemplateOverride` | `destructive` | Delete Email Template Override. BigCommerce DELETE /v3/marketing/email-templates/{template-name}. |
| `marketing.getAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.getAbandonedCartEmailTemplate` | `read` | Get Email Template. BigCommerce GET /v3/marketing/abandoned-cart-emails/{id}. |
| `marketing.getAbandonedCartEmailTemplates` | `bigcommerce.api.marketing.getAbandonedCartEmailTemplates` | `read` | List Abandoned Cart Email Templates. BigCommerce GET /v3/marketing/abandoned-cart-emails. |
| `marketing.getAbandonedCartEmailTemplateSettings` | `bigcommerce.api.marketing.getAbandonedCartEmailTemplateSettings` | `read` | Get Email Template Settings. BigCommerce GET /v3/marketing/abandoned-cart-emails/settings. |
| `marketing.getDefaultAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.getDefaultAbandonedCartEmailTemplate` | `read` | Get Default Email Template. BigCommerce GET /v3/marketing/abandoned-cart-emails/default. |
| `marketing.getEmailTemplate` | `bigcommerce.api.marketing.getEmailTemplate` | `read` | Get Email Template. BigCommerce GET /v3/marketing/email-templates/{template-name}. |
| `marketing.getEmailTemplates` | `bigcommerce.api.marketing.getEmailTemplates` | `read` | List Email Templates. BigCommerce GET /v3/marketing/email-templates. |
| `marketing.updateAbandonedCartEmailTemplate` | `bigcommerce.api.marketing.updateAbandonedCartEmailTemplate` | `write` | Update Email Template. BigCommerce PUT /v3/marketing/abandoned-cart-emails/{id}. |
| `marketing.updateAbandonedCartEmailTemplateSettings` | `bigcommerce.api.marketing.updateAbandonedCartEmailTemplateSettings` | `write` | Update Email Template Settings. BigCommerce PUT /v3/marketing/abandoned-cart-emails/settings. |
| `marketing.updateEmailTemplate` | `bigcommerce.api.marketing.updateEmailTemplate` | `write` | Update Template. BigCommerce PUT /v3/marketing/email-templates/{template-name}. |
| `orders.captureOrderPayment` | `bigcommerce.api.orders.captureOrderPayment` | `destructive` | Capture Order Payment. BigCommerce POST /v3/orders/{order_id}/payment_actions/capture. |
| `orders.create` | `bigcommerce.api.orders.create` | `destructive` | Create Order. BigCommerce POST /v2/orders. |
| `orders.createOrderMetafield` | `bigcommerce.api.orders.createOrderMetafield` | `write` | Create Metafields. BigCommerce POST /v3/orders/{order_id}/metafields. |
| `orders.createOrderRefund` | `bigcommerce.api.orders.createOrderRefund` | `destructive` | Create Refund. BigCommerce POST /v3/orders/{order_id}/payment_actions/refunds. |
| `orders.createOrderRefundQuotes` | `bigcommerce.api.orders.createOrderRefundQuotes` | `destructive` | Create Refund Quote. BigCommerce POST /v3/orders/{order_id}/payment_actions/refund_quotes. |
| `orders.createOrderShipments` | `bigcommerce.api.orders.createOrderShipments` | `destructive` | Create Order Shipment. BigCommerce POST /v2/orders/{order_id}/shipments. |
| `orders.createOrdersMetafields` | `bigcommerce.api.orders.createOrdersMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/orders/metafields. |
| `orders.delete` | `bigcommerce.api.orders.delete` | `destructive` | Archive Order. BigCommerce DELETE /v2/orders/{order_id}. |
| `orders.deleteOrderMetafield` | `bigcommerce.api.orders.deleteOrderMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/orders/{order_id}/metafields/{metafield_id}. |
| `orders.deleteOrderShipment` | `bigcommerce.api.orders.deleteOrderShipment` | `destructive` | Delete Order Shipment. BigCommerce DELETE /v2/orders/{order_id}/shipments/{shipment_id}. |
| `orders.deleteOrderShipments` | `bigcommerce.api.orders.deleteOrderShipments` | `destructive` | Delete Order Shipments. BigCommerce DELETE /v2/orders/{order_id}/shipments. |
| `orders.deleteOrdersMetafields` | `bigcommerce.api.orders.deleteOrdersMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/orders/metafields. |
| `orders.deletePickup` | `bigcommerce.api.orders.deletePickup` | `destructive` | Delete Pickups. BigCommerce DELETE /v3/orders/pickups. |
| `orders.deleteV2` | `bigcommerce.api.orders.deleteV2` | `destructive` | Delete All Orders. BigCommerce DELETE /v2/orders. |
| `orders.get` | `bigcommerce.api.orders.get` | `read` | Get Order. BigCommerce GET /v2/orders/{order_id}. |
| `orders.getChannelOrderSettings` | `bigcommerce.api.orders.getChannelOrderSettings` | `read` | Get Channel Order Settings. BigCommerce GET /v3/orders/settings/channels/{channel_id}. |
| `orders.getGlobalOrderSettings` | `bigcommerce.api.orders.getGlobalOrderSettings` | `read` | Get Global Order Settings. BigCommerce GET /v3/orders/settings. |
| `orders.getOrderConsignments` | `bigcommerce.api.orders.getOrderConsignments` | `read` | List Consignments. BigCommerce GET /v2/orders/{order_id}/consignments. |
| `orders.getOrderConsignmentShippingQuotes` | `bigcommerce.api.orders.getOrderConsignmentShippingQuotes` | `read` | List Consignment Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/consignments/shipping/{shipping_consignment_id}/shipping_quotes. |
| `orders.getOrderCoupons` | `bigcommerce.api.orders.getOrderCoupons` | `read` | List Order Coupons. BigCommerce GET /v2/orders/{order_id}/coupons. |
| `orders.getOrderFees` | `bigcommerce.api.orders.getOrderFees` | `read` | List Fees. BigCommerce GET /v2/orders/{order_id}/fees. |
| `orders.getOrderMessages` | `bigcommerce.api.orders.getOrderMessages` | `read` | List Order Messages. BigCommerce GET /v2/orders/{order_id}/messages. |
| `orders.getOrderMetafield` | `bigcommerce.api.orders.getOrderMetafield` | `read` | Get Metafield. BigCommerce GET /v3/orders/{order_id}/metafields/{metafield_id}. |
| `orders.getOrderMetafields` | `bigcommerce.api.orders.getOrderMetafields` | `read` | List Order Metafields. BigCommerce GET /v3/orders/{order_id}/metafields. |
| `orders.getOrderProduct` | `bigcommerce.api.orders.getOrderProduct` | `read` | Get Order Product. BigCommerce GET /v2/orders/{order_id}/products/{product_id}. |
| `orders.getOrderProducts` | `bigcommerce.api.orders.getOrderProducts` | `read` | List Order Products. BigCommerce GET /v2/orders/{order_id}/products. |
| `orders.getOrderRefund` | `bigcommerce.api.orders.getOrderRefund` | `read` | Get Refund. BigCommerce GET /v3/orders/payment_actions/refunds/{refund_id}. |
| `orders.getOrderRefundById` | `bigcommerce.api.orders.getOrderRefundById` | `read` | Get Order Refund. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds/{refund_id}. |
| `orders.getOrderRefunds` | `bigcommerce.api.orders.getOrderRefunds` | `read` | List Refunds for Order. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds. |
| `orders.getOrdersCount` | `bigcommerce.api.orders.getOrdersCount` | `read` | Get Count of Orders. BigCommerce GET /v2/orders/count. |
| `orders.getOrderShipment` | `bigcommerce.api.orders.getOrderShipment` | `read` | Get Shipment. BigCommerce GET /v2/orders/{order_id}/shipments/{shipment_id}. |
| `orders.getOrderShipments` | `bigcommerce.api.orders.getOrderShipments` | `read` | List Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments. |
| `orders.getOrderShipmentsCount` | `bigcommerce.api.orders.getOrderShipmentsCount` | `read` | Get Count of Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments/count. |
| `orders.getOrderShippingAddress` | `bigcommerce.api.orders.getOrderShippingAddress` | `read` | Get Shipping Address. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{id}. |
| `orders.getOrderShippingAddresses` | `bigcommerce.api.orders.getOrderShippingAddresses` | `read` | List Order Shipping Addresses. BigCommerce GET /v2/orders/{order_id}/shipping_addresses. |
| `orders.getOrderShippingAddressShippingQuotes` | `bigcommerce.api.orders.getOrderShippingAddressShippingQuotes` | `read` | List Order Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{shipping_address_id}/shipping_quotes. |
| `orders.getOrdersMetafields` | `bigcommerce.api.orders.getOrdersMetafields` | `read` | List Order Metafields. BigCommerce GET /v3/orders/metafields. |
| `orders.getOrdersRefunds` | `bigcommerce.api.orders.getOrdersRefunds` | `read` | List Refunds. BigCommerce GET /v3/orders/payment_actions/refunds. |
| `orders.getOrderTaxes` | `bigcommerce.api.orders.getOrderTaxes` | `read` | List Order Taxes. BigCommerce GET /v2/orders/{order_id}/taxes. |
| `orders.getOrderTransactions` | `bigcommerce.api.orders.getOrderTransactions` | `read` | List Transactions. BigCommerce GET /v3/orders/{order_id}/transactions. |
| `orders.getPickup` | `bigcommerce.api.orders.getPickup` | `read` | List Pickups. BigCommerce GET /v3/orders/pickups. |
| `orders.list` | `bigcommerce.api.orders.list` | `read` | List Orders. BigCommerce GET /v2/orders. |
| `orders.postPickup` | `bigcommerce.api.orders.postPickup` | `write` | Create Pickups. BigCommerce POST /v3/orders/pickups. |
| `orders.putPickup` | `bigcommerce.api.orders.putPickup` | `write` | Update Pickups. BigCommerce PUT /v3/orders/pickups. |
| `orders.update` | `bigcommerce.api.orders.update` | `destructive` | Update Order. BigCommerce PUT /v2/orders/{order_id}. |
| `orders.updateChannelOrderSettings` | `bigcommerce.api.orders.updateChannelOrderSettings` | `write` | Update Channel Order Settings. BigCommerce PUT /v3/orders/settings/channels/{channel_id}. |
| `orders.updateGlobalOrderSettings` | `bigcommerce.api.orders.updateGlobalOrderSettings` | `write` | Update Global Order Settings. BigCommerce PUT /v3/orders/settings. |
| `orders.updateOrderMetafield` | `bigcommerce.api.orders.updateOrderMetafield` | `write` | Update Metafield. BigCommerce PUT /v3/orders/{order_id}/metafields/{metafield_id}. |
| `orders.updateOrderShipment` | `bigcommerce.api.orders.updateOrderShipment` | `destructive` | Update Shipment. BigCommerce PUT /v2/orders/{order_id}/shipments/{shipment_id}. |
| `orders.updateOrderShippingAddress` | `bigcommerce.api.orders.updateOrderShippingAddress` | `write` | Update Shipping Address. BigCommerce PUT /v2/orders/{order_id}/shipping_addresses/{id}. |
| `orders.updateOrdersMetafields` | `bigcommerce.api.orders.updateOrdersMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/orders/metafields. |
| `orders.voidOrderPayment` | `bigcommerce.api.orders.voidOrderPayment` | `destructive` | Void. BigCommerce POST /v3/orders/{order_id}/payment_actions/void. |
| `orderStatuses.getOrderStatusesStatus` | `bigcommerce.api.orderStatuses.getOrderStatusesStatus` | `read` | Get Single Order Status by ID. BigCommerce GET /v2/order_statuses/{status_id}. |
| `orderStatuses.list` | `bigcommerce.api.orderStatuses.list` | `read` | List Order Statuses. BigCommerce GET /v2/order_statuses. |
| `payments.createPaymentAccessToken` | `bigcommerce.api.payments.createPaymentAccessToken` | `destructive` | Create Payment Access Token. BigCommerce POST /v3/payments/access_tokens. |
| `payments.getPaymentMethods` | `bigcommerce.api.payments.getPaymentMethods` | `read` | List Accepted Payment Methods. BigCommerce GET /v3/payments/methods. |
| `pickup.deletePickupMethods` | `bigcommerce.api.pickup.deletePickupMethods` | `destructive` | Delete Pickup Methods. BigCommerce DELETE /v3/pickup/methods. |
| `pickup.getPickupMethods` | `bigcommerce.api.pickup.getPickupMethods` | `read` | List Pickup Methods. BigCommerce GET /v3/pickup/methods. |
| `pickup.postPickupMethods` | `bigcommerce.api.pickup.postPickupMethods` | `write` | Create Pickup Methods. BigCommerce POST /v3/pickup/methods. |
| `pickup.postPickupOptions` | `bigcommerce.api.pickup.postPickupOptions` | `write` | Find Available Pickup Options. BigCommerce POST /v3/pickup/options. |
| `pickup.putPickupMethods` | `bigcommerce.api.pickup.putPickupMethods` | `write` | Update Pickup Methods. BigCommerce PUT /v3/pickup/methods. |
| `pricelists.create` | `bigcommerce.api.pricelists.create` | `write` | Create Price List. BigCommerce POST /v3/pricelists. |
| `pricelists.createPriceListAssignments` | `bigcommerce.api.pricelists.createPriceListAssignments` | `write` | Create Price List Assignments. BigCommerce POST /v3/pricelists/assignments. |
| `pricelists.createPriceListRecords` | `bigcommerce.api.pricelists.createPriceListRecords` | `write` | Create Price List Records. BigCommerce POST /v3/pricelists/{price_list_id}/records. |
| `pricelists.createPriceListsRecords` | `bigcommerce.api.pricelists.createPriceListsRecords` | `write` | Create Batch of Price Lists Records. BigCommerce POST /v3/pricelists/records. |
| `pricelists.delete` | `bigcommerce.api.pricelists.delete` | `destructive` | Delete Price List. BigCommerce DELETE /v3/pricelists/{price_list_id}. |
| `pricelists.deletePriceListAssignments` | `bigcommerce.api.pricelists.deletePriceListAssignments` | `destructive` | Delete Price List Assignments. BigCommerce DELETE /v3/pricelists/assignments. |
| `pricelists.deletePriceListRecord` | `bigcommerce.api.pricelists.deletePriceListRecord` | `destructive` | Delete Price Record by Currency Code. BigCommerce DELETE /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}. |
| `pricelists.deletePriceListRecords` | `bigcommerce.api.pricelists.deletePriceListRecords` | `destructive` | Delete Price List Record. BigCommerce DELETE /v3/pricelists/{price_list_id}/records. |
| `pricelists.deleteV3` | `bigcommerce.api.pricelists.deleteV3` | `destructive` | Delete All Price Lists. BigCommerce DELETE /v3/pricelists. |
| `pricelists.get` | `bigcommerce.api.pricelists.get` | `read` | Get Price List. BigCommerce GET /v3/pricelists/{price_list_id}. |
| `pricelists.getListOfPriceListAssignments` | `bigcommerce.api.pricelists.getListOfPriceListAssignments` | `read` | Get Price List Assignments. BigCommerce GET /v3/pricelists/assignments. |
| `pricelists.getPriceListRecord` | `bigcommerce.api.pricelists.getPriceListRecord` | `read` | Get Price Record by Currency Code. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}. |
| `pricelists.getPriceListRecords` | `bigcommerce.api.pricelists.getPriceListRecords` | `read` | List Price List Records. BigCommerce GET /v3/pricelists/{price_list_id}/records. |
| `pricelists.getPriceListRecordsByVariantId` | `bigcommerce.api.pricelists.getPriceListRecordsByVariantId` | `read` | List Price Records by Variant. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}. |
| `pricelists.list` | `bigcommerce.api.pricelists.list` | `read` | List Price Lists. BigCommerce GET /v3/pricelists. |
| `pricelists.setPriceListRecord` | `bigcommerce.api.pricelists.setPriceListRecord` | `write` | Set Price List Record by Currency Code. BigCommerce PUT /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}. |
| `pricelists.update` | `bigcommerce.api.pricelists.update` | `write` | Update Price List. BigCommerce PUT /v3/pricelists/{price_list_id}. |
| `pricelists.upsertPriceListAssignment` | `bigcommerce.api.pricelists.upsertPriceListAssignment` | `write` | Upsert Price List Assignment. BigCommerce PUT /v3/pricelists/{price_list_id}/assignments. |
| `pricelists.upsertPriceListRecords` | `bigcommerce.api.pricelists.upsertPriceListRecords` | `write` | Upsert Price List Records. BigCommerce PUT /v3/pricelists/{price_list_id}/records. |
| `pricelists.upsertPriceListsRecords` | `bigcommerce.api.pricelists.upsertPriceListsRecords` | `write` | Create or Update Batch of Price Lists Records. BigCommerce PUT /v3/pricelists/records. |
| `products.create` | `bigcommerce.api.products.create` | `write` | Create Product. BigCommerce POST /v3/catalog/products. |
| `products.createBulkPricingRule` | `bigcommerce.api.products.createBulkPricingRule` | `write` | Create Bulk Pricing Rule. BigCommerce POST /v3/catalog/products/{product_id}/bulk-pricing-rules. |
| `products.createProductComplexRule` | `bigcommerce.api.products.createProductComplexRule` | `write` | Create Complex Rule. BigCommerce POST /v3/catalog/products/{product_id}/complex-rules. |
| `products.createProductCustomField` | `bigcommerce.api.products.createProductCustomField` | `write` | Create Product Custom Field. BigCommerce POST /v3/catalog/products/{product_id}/custom-fields. |
| `products.createProductImage` | `bigcommerce.api.products.createProductImage` | `write` | Create Product Image. BigCommerce POST /v3/catalog/products/{product_id}/images. |
| `products.createProductMetafield` | `bigcommerce.api.products.createProductMetafield` | `write` | Create Product Metafield. BigCommerce POST /v3/catalog/products/{product_id}/metafields. |
| `products.createProductModifier` | `bigcommerce.api.products.createProductModifier` | `write` | Create Product Modifier. BigCommerce POST /v3/catalog/products/{product_id}/modifiers. |
| `products.createProductModifierImage` | `bigcommerce.api.products.createProductModifierImage` | `write` | Create Product Modifier Image. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image. |
| `products.createProductModifierValue` | `bigcommerce.api.products.createProductModifierValue` | `write` | Create Product Modifier Value. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values. |
| `products.createProductReview` | `bigcommerce.api.products.createProductReview` | `write` | Create Product Review. BigCommerce POST /v3/catalog/products/{product_id}/reviews. |
| `products.createProductsCategoryAssignments` | `bigcommerce.api.products.createProductsCategoryAssignments` | `write` | Create Products Category Assignments. BigCommerce PUT /v3/catalog/products/category-assignments. |
| `products.createProductsChannelAssignments` | `bigcommerce.api.products.createProductsChannelAssignments` | `write` | Create Products Channel Assignments. BigCommerce PUT /v3/catalog/products/channel-assignments. |
| `products.createProductsMetafields` | `bigcommerce.api.products.createProductsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/products/metafields. |
| `products.createProductVariant` | `bigcommerce.api.products.createProductVariant` | `write` | Create Product Variant. BigCommerce POST /v3/catalog/products/{product_id}/variants. |
| `products.createProductVariantImage` | `bigcommerce.api.products.createProductVariantImage` | `write` | Create Product Variant Image. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/image. |
| `products.createProductVariantMetafield` | `bigcommerce.api.products.createProductVariantMetafield` | `write` | Create Product Variant Metafield. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/metafields. |
| `products.createProductVariantOption` | `bigcommerce.api.products.createProductVariantOption` | `write` | Create Product Variant Option. BigCommerce POST /v3/catalog/products/{product_id}/options. |
| `products.createProductVariantOptionValue` | `bigcommerce.api.products.createProductVariantOptionValue` | `write` | Create Product Variant Option Value. BigCommerce POST /v3/catalog/products/{product_id}/options/{option_id}/values. |
| `products.createProductVideo` | `bigcommerce.api.products.createProductVideo` | `write` | Create Product Video. BigCommerce POST /v3/catalog/products/{product_id}/videos. |
| `products.delete` | `bigcommerce.api.products.delete` | `destructive` | Delete Product. BigCommerce DELETE /v3/catalog/products/{product_id}. |
| `products.deleteBulkPricingRule` | `bigcommerce.api.products.deleteBulkPricingRule` | `destructive` | Delete Bulk Pricing Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}. |
| `products.deleteProductComplexRule` | `bigcommerce.api.products.deleteProductComplexRule` | `destructive` | Delete Product Complex Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}. |
| `products.deleteProductCustomField` | `bigcommerce.api.products.deleteProductCustomField` | `destructive` | Delete Product Custom Field. BigCommerce DELETE /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}. |
| `products.deleteProductImage` | `bigcommerce.api.products.deleteProductImage` | `destructive` | Delete Product Image. BigCommerce DELETE /v3/catalog/products/{product_id}/images/{image_id}. |
| `products.deleteProductMetafield` | `bigcommerce.api.products.deleteProductMetafield` | `destructive` | Delete Product Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/metafields/{metafield_id}. |
| `products.deleteProductModifier` | `bigcommerce.api.products.deleteProductModifier` | `destructive` | Delete Product Modifier. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}. |
| `products.deleteProductModifierValue` | `bigcommerce.api.products.deleteProductModifierValue` | `destructive` | Delete Product Modifier Value. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}. |
| `products.deleteProductReview` | `bigcommerce.api.products.deleteProductReview` | `destructive` | Delete Product Review. BigCommerce DELETE /v3/catalog/products/{product_id}/reviews/{review_id}. |
| `products.deleteProductsCategoryAssignments` | `bigcommerce.api.products.deleteProductsCategoryAssignments` | `destructive` | Delete Products Category Assignments. BigCommerce DELETE /v3/catalog/products/category-assignments. |
| `products.deleteProductsChannelAssignments` | `bigcommerce.api.products.deleteProductsChannelAssignments` | `destructive` | Delete Products Channel Assignments. BigCommerce DELETE /v3/catalog/products/channel-assignments. |
| `products.deleteProductsMetafields` | `bigcommerce.api.products.deleteProductsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/products/metafields. |
| `products.deleteProductVariant` | `bigcommerce.api.products.deleteProductVariant` | `destructive` | Delete Product Variant. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}. |
| `products.deleteProductVariantMetafield` | `bigcommerce.api.products.deleteProductVariantMetafield` | `destructive` | Delete Product Variant Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}. |
| `products.deleteProductVariantOption` | `bigcommerce.api.products.deleteProductVariantOption` | `destructive` | Delete Product Variant Option. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}. |
| `products.deleteProductVariantOptionValue` | `bigcommerce.api.products.deleteProductVariantOptionValue` | `destructive` | Delete Product Variant Option Value. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}. |
| `products.deleteProductVideo` | `bigcommerce.api.products.deleteProductVideo` | `destructive` | Delete Product Video. BigCommerce DELETE /v3/catalog/products/{product_id}/videos/{id}. |
| `products.deleteV3` | `bigcommerce.api.products.deleteV3` | `destructive` | Delete Products. BigCommerce DELETE /v3/catalog/products. |
| `products.get` | `bigcommerce.api.products.get` | `read` | Get Product. BigCommerce GET /v3/catalog/products/{product_id}. |
| `products.getAllBulkPricingRules` | `bigcommerce.api.products.getAllBulkPricingRules` | `read` | List Bulk Pricing Rules. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules. |
| `products.getBulkPricingRule` | `bigcommerce.api.products.getBulkPricingRule` | `read` | Get Bulk Pricing Rule. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}. |
| `products.getProductComplexRule` | `bigcommerce.api.products.getProductComplexRule` | `read` | Get Product Complex Rule. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}. |
| `products.getProductComplexRules` | `bigcommerce.api.products.getProductComplexRules` | `read` | List Complex Rules. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules. |
| `products.getProductCustomField` | `bigcommerce.api.products.getProductCustomField` | `read` | Get Product Custom Field. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}. |
| `products.getProductCustomFields` | `bigcommerce.api.products.getProductCustomFields` | `read` | List Product Custom Fields. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields. |
| `products.getProductImage` | `bigcommerce.api.products.getProductImage` | `read` | Get Product Image. BigCommerce GET /v3/catalog/products/{product_id}/images/{image_id}. |
| `products.getProductImages` | `bigcommerce.api.products.getProductImages` | `read` | List Product Images. BigCommerce GET /v3/catalog/products/{product_id}/images. |
| `products.getProductMetafield` | `bigcommerce.api.products.getProductMetafield` | `read` | Get Product Metafield. BigCommerce GET /v3/catalog/products/{product_id}/metafields/{metafield_id}. |
| `products.getProductMetafields` | `bigcommerce.api.products.getProductMetafields` | `read` | List Product Metafields. BigCommerce GET /v3/catalog/products/{product_id}/metafields. |
| `products.getProductModifier` | `bigcommerce.api.products.getProductModifier` | `read` | Get Product Modifier. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}. |
| `products.getProductModifiers` | `bigcommerce.api.products.getProductModifiers` | `read` | List Product Modifiers. BigCommerce GET /v3/catalog/products/{product_id}/modifiers. |
| `products.getProductModifierValue` | `bigcommerce.api.products.getProductModifierValue` | `read` | Get Product Modifier Value. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}. |
| `products.getProductModifierValues` | `bigcommerce.api.products.getProductModifierValues` | `read` | List Product Modifier Values. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values. |
| `products.getProductReview` | `bigcommerce.api.products.getProductReview` | `read` | Get Product Review. BigCommerce GET /v3/catalog/products/{product_id}/reviews/{review_id}. |
| `products.getProductReviews` | `bigcommerce.api.products.getProductReviews` | `read` | List Product Reviews. BigCommerce GET /v3/catalog/products/{product_id}/reviews. |
| `products.getProductsCategoryAssignments` | `bigcommerce.api.products.getProductsCategoryAssignments` | `read` | List Products Category Assignments. BigCommerce GET /v3/catalog/products/category-assignments. |
| `products.getProductsChannelAssignments` | `bigcommerce.api.products.getProductsChannelAssignments` | `read` | List Products Channel Assignments. BigCommerce GET /v3/catalog/products/channel-assignments. |
| `products.getProductsMetafields` | `bigcommerce.api.products.getProductsMetafields` | `read` | List Multiple Product Metafields. BigCommerce GET /v3/catalog/products/metafields. |
| `products.getProductVariant` | `bigcommerce.api.products.getProductVariant` | `read` | Get Product Variant. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}. |
| `products.getProductVariantMetafield` | `bigcommerce.api.products.getProductVariantMetafield` | `read` | Get Product Variant Metafield. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}. |
| `products.getProductVariantMetafields` | `bigcommerce.api.products.getProductVariantMetafields` | `read` | List Product Variant Metafields. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields. |
| `products.getProductVariantOption` | `bigcommerce.api.products.getProductVariantOption` | `read` | Get Product Variant Option. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}. |
| `products.getProductVariantOptions` | `bigcommerce.api.products.getProductVariantOptions` | `read` | List Product Variant Options. BigCommerce GET /v3/catalog/products/{product_id}/options. |
| `products.getProductVariantOptionValue` | `bigcommerce.api.products.getProductVariantOptionValue` | `read` | Get Product Variant Option Value. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}. |
| `products.getProductVariantOptionValues` | `bigcommerce.api.products.getProductVariantOptionValues` | `read` | List Product Variant Option Values. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values. |
| `products.getProductVariants` | `bigcommerce.api.products.getProductVariants` | `read` | List Product Variants. BigCommerce GET /v3/catalog/products/{product_id}/variants. |
| `products.getProductVideo` | `bigcommerce.api.products.getProductVideo` | `read` | Get Product Video. BigCommerce GET /v3/catalog/products/{product_id}/videos/{id}. |
| `products.getProductVideos` | `bigcommerce.api.products.getProductVideos` | `read` | List Product Videos. BigCommerce GET /v3/catalog/products/{product_id}/videos. |
| `products.list` | `bigcommerce.api.products.list` | `read` | List Products. BigCommerce GET /v3/catalog/products. |
| `products.update` | `bigcommerce.api.products.update` | `write` | Update Product. BigCommerce PUT /v3/catalog/products/{product_id}. |
| `products.updateBatch` | `bigcommerce.api.products.updateBatch` | `write` | Update Products (batch). BigCommerce PUT /v3/catalog/products. |
| `products.updateBulkPricingRule` | `bigcommerce.api.products.updateBulkPricingRule` | `write` | Update Bulk Pricing Rule. BigCommerce PUT /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}. |
| `products.updateProductComplexRule` | `bigcommerce.api.products.updateProductComplexRule` | `write` | Update Product Complex Rule. BigCommerce PUT /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}. |
| `products.updateProductCustomField` | `bigcommerce.api.products.updateProductCustomField` | `write` | Update Product Custom Field. BigCommerce PUT /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}. |
| `products.updateProductImage` | `bigcommerce.api.products.updateProductImage` | `write` | Update Product Image. BigCommerce PUT /v3/catalog/products/{product_id}/images/{image_id}. |
| `products.updateProductMetafield` | `bigcommerce.api.products.updateProductMetafield` | `write` | Update Product Metafield. BigCommerce PUT /v3/catalog/products/{product_id}/metafields/{metafield_id}. |
| `products.updateProductModifier` | `bigcommerce.api.products.updateProductModifier` | `write` | Update Product Modifier. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}. |
| `products.updateProductModifierValue` | `bigcommerce.api.products.updateProductModifierValue` | `write` | Update Product Modifier Value. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}. |
| `products.updateProductReview` | `bigcommerce.api.products.updateProductReview` | `write` | Update Product Review. BigCommerce PUT /v3/catalog/products/{product_id}/reviews/{review_id}. |
| `products.updateProductsMetafields` | `bigcommerce.api.products.updateProductsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/products/metafields. |
| `products.updateProductVariant` | `bigcommerce.api.products.updateProductVariant` | `write` | Update Product Variant. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}. |
| `products.updateProductVariantMetafield` | `bigcommerce.api.products.updateProductVariantMetafield` | `write` | Update Product Variant Metafields. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}. |
| `products.updateProductVariantOption` | `bigcommerce.api.products.updateProductVariantOption` | `write` | Update Product Variant Option. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}. |
| `products.updateProductVariantOptionValue` | `bigcommerce.api.products.updateProductVariantOptionValue` | `write` | Update Product Variant Option Value. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}. |
| `products.updateProductVideo` | `bigcommerce.api.products.updateProductVideo` | `write` | Update Product Video. BigCommerce PUT /v3/catalog/products/{product_id}/videos/{id}. |
| `promotions.archivePromotions` | `bigcommerce.api.promotions.archivePromotions` | `write` | Archive Multiple Promotions. BigCommerce POST /v3/promotions/archive. |
| `promotions.create` | `bigcommerce.api.promotions.create` | `write` | Create Promotion. BigCommerce POST /v3/promotions. |
| `promotions.createPromotionCode` | `bigcommerce.api.promotions.createPromotionCode` | `write` | Create Coupon Code. BigCommerce POST /v3/promotions/{promotion_id}/codes. |
| `promotions.delete` | `bigcommerce.api.promotions.delete` | `destructive` | Delete Promotion. BigCommerce DELETE /v3/promotions/{id}. |
| `promotions.deleteCouponCode` | `bigcommerce.api.promotions.deleteCouponCode` | `destructive` | Delete Coupon Code by ID. BigCommerce DELETE /v3/promotions/{promotion_id}/codes/{code_id}. |
| `promotions.deleteCouponCodeByCode` | `bigcommerce.api.promotions.deleteCouponCodeByCode` | `destructive` | Delete Coupon Code. BigCommerce DELETE /v3/promotions/codes. |
| `promotions.deleteCouponCodes` | `bigcommerce.api.promotions.deleteCouponCodes` | `destructive` | Delete Multiple Coupon Codes. BigCommerce DELETE /v3/promotions/{promotion_id}/codes. |
| `promotions.deleteV3` | `bigcommerce.api.promotions.deleteV3` | `destructive` | Delete Multiple Promotions. BigCommerce DELETE /v3/promotions. |
| `promotions.generatePromotionCodesBatch` | `bigcommerce.api.promotions.generatePromotionCodesBatch` | `write` | Generate Multiple Coupon Codes. BigCommerce POST /v3/promotions/{promotion_id}/codegen. |
| `promotions.get` | `bigcommerce.api.promotions.get` | `read` | Get Promotion. BigCommerce GET /v3/promotions/{id}. |
| `promotions.getCouponCodeByCode` | `bigcommerce.api.promotions.getCouponCodeByCode` | `read` | Get Coupon Code. BigCommerce GET /v3/promotions/codes. |
| `promotions.getGlobalPromotionSettings` | `bigcommerce.api.promotions.getGlobalPromotionSettings` | `read` | Get Global Promotion Settings. BigCommerce GET /v3/promotions/settings. |
| `promotions.getLatestPromotionTask` | `bigcommerce.api.promotions.getLatestPromotionTask` | `read` | Get Latest Promotion Task. BigCommerce GET /v3/promotions/latest-task. |
| `promotions.getPromotionCodes` | `bigcommerce.api.promotions.getPromotionCodes` | `read` | List Coupon Codes. BigCommerce GET /v3/promotions/{promotion_id}/codes. |
| `promotions.importPromotionCodes` | `bigcommerce.api.promotions.importPromotionCodes` | `write` | Import Coupon Codes. BigCommerce POST /v3/promotions/{promotion_id}/import-codes. |
| `promotions.list` | `bigcommerce.api.promotions.list` | `read` | List Promotions. BigCommerce GET /v3/promotions. |
| `promotions.reschedulePromotionCodes` | `bigcommerce.api.promotions.reschedulePromotionCodes` | `write` | Reschedule Multiple Coupon Codes. BigCommerce PUT /v3/promotions/{promotion_id}/reschedulecodes. |
| `promotions.unarchivePromotions` | `bigcommerce.api.promotions.unarchivePromotions` | `write` | Unarchive Multiple Promotions. BigCommerce POST /v3/promotions/unarchive. |
| `promotions.update` | `bigcommerce.api.promotions.update` | `write` | Update Promotion. BigCommerce PUT /v3/promotions/{id}. |
| `promotions.updateGlobalPromotionSettings` | `bigcommerce.api.promotions.updateGlobalPromotionSettings` | `write` | Update Global Promotion Settings. BigCommerce PUT /v3/promotions/settings. |
| `redirects.create` | `bigcommerce.api.redirects.create` | `write` | Create Redirect. BigCommerce POST /v2/redirects. |
| `redirects.delete` | `bigcommerce.api.redirects.delete` | `destructive` | Delete Redirect. BigCommerce DELETE /v2/redirects/{id}. |
| `redirects.update` | `bigcommerce.api.redirects.update` | `write` | Update Redirect. BigCommerce PUT /v2/redirects/{id}. |
| `segments.deleteShopperProfile` | `bigcommerce.api.segments.deleteShopperProfile` | `destructive` | Remove Shopper Profiles from Segment. BigCommerce DELETE /v3/segments/{segmentId}/shopper-profiles. |
| `segments.deleteStoreSegment` | `bigcommerce.api.segments.deleteStoreSegment` | `destructive` | Delete Segments. BigCommerce DELETE /v3/segments. |
| `segments.getPaginatedSegmentsList` | `bigcommerce.api.segments.getPaginatedSegmentsList` | `read` | List Segments. BigCommerce GET /v3/segments. |
| `segments.getSegmentProfiles` | `bigcommerce.api.segments.getSegmentProfiles` | `read` | List Shopper Profiles in Segment. BigCommerce GET /v3/segments/{segmentId}/shopper-profiles. |
| `segments.postShopperProfile` | `bigcommerce.api.segments.postShopperProfile` | `write` | Add Shopper Profiles to Segment. BigCommerce POST /v3/segments/{segmentId}/shopper-profiles. |
| `segments.putSegmentObjects` | `bigcommerce.api.segments.putSegmentObjects` | `write` | Update Segments. BigCommerce PUT /v3/segments. |
| `segments.segmentsPostRequest` | `bigcommerce.api.segments.segmentsPostRequest` | `write` | Create Segments. BigCommerce POST /v3/segments. |
| `settings.createSettingsFaviconImage` | `bigcommerce.api.settings.createSettingsFaviconImage` | `write` | Create Favicon Image. BigCommerce POST /v3/settings/favicon/image. |
| `settings.createSettingsLogoImage` | `bigcommerce.api.settings.createSettingsLogoImage` | `write` | Create Logo Image. BigCommerce POST /v3/settings/logo/image. |
| `settings.getAnalyticsProvider` | `bigcommerce.api.settings.getAnalyticsProvider` | `read` | Get Web Analytics Provider. BigCommerce GET /v3/settings/analytics/{id}. |
| `settings.getAnalyticsProviders` | `bigcommerce.api.settings.getAnalyticsProviders` | `read` | List Web Analytics Providers. BigCommerce GET /v3/settings/analytics. |
| `settings.getSettingsAvailableFilters` | `bigcommerce.api.settings.getSettingsAvailableFilters` | `read` | List Available Filters. BigCommerce GET /v3/settings/search/filters/available. |
| `settings.getSettingsCatalog` | `bigcommerce.api.settings.getSettingsCatalog` | `read` | Get Catalog Settings. BigCommerce GET /v3/settings/catalog. |
| `settings.getSettingsEmailStatuses` | `bigcommerce.api.settings.getSettingsEmailStatuses` | `read` | Get Transactional Email Settings. BigCommerce GET /v3/settings/email-statuses. |
| `settings.getSettingsEnabledSearchFilters` | `bigcommerce.api.settings.getSettingsEnabledSearchFilters` | `read` | List Enabled Filters. BigCommerce GET /v3/settings/search/filters. |
| `settings.getSettingsFiltersContexts` | `bigcommerce.api.settings.getSettingsFiltersContexts` | `read` | List Contextual Filters. BigCommerce GET /v3/settings/search/filters/contexts. |
| `settings.getSettingsInventory` | `bigcommerce.api.settings.getSettingsInventory` | `read` | Get Inventory Settings. BigCommerce GET /v3/settings/inventory. |
| `settings.getSettingsInventoryNotifications` | `bigcommerce.api.settings.getSettingsInventoryNotifications` | `read` | Get Inventory Notifications Settings. BigCommerce GET /v3/settings/inventory/notifications. |
| `settings.getSettingsLocale` | `bigcommerce.api.settings.getSettingsLocale` | `read` | Get Locale Settings. BigCommerce GET /v3/settings/store/locale. |
| `settings.getSettingsLogo` | `bigcommerce.api.settings.getSettingsLogo` | `read` | Get Store Logo Settings. BigCommerce GET /v3/settings/logo. |
| `settings.getSettingsMeasurementUnits` | `bigcommerce.api.settings.getSettingsMeasurementUnits` | `read` | Get Units of Measurement Settings. BigCommerce GET /v3/settings/store/units-of-measurement. |
| `settings.getSettingsRobotsTxt` | `bigcommerce.api.settings.getSettingsRobotsTxt` | `read` | Get Robots.txt Settings. BigCommerce GET /v3/settings/storefront/robotstxt. |
| `settings.getSettingsStorefrontCategory` | `bigcommerce.api.settings.getSettingsStorefrontCategory` | `read` | Get Storefront Category Settings. BigCommerce GET /v3/settings/storefront/category. |
| `settings.getSettingsStorefrontProduct` | `bigcommerce.api.settings.getSettingsStorefrontProduct` | `read` | Get Storefront Product Settings. BigCommerce GET /v3/settings/storefront/product. |
| `settings.getSettingsStorefrontSearch` | `bigcommerce.api.settings.getSettingsStorefrontSearch` | `read` | Get Storefront Search Settings. BigCommerce GET /v3/settings/storefront/search. |
| `settings.getSettingsStorefrontSecurity` | `bigcommerce.api.settings.getSettingsStorefrontSecurity` | `read` | Get Storefront Security Settings. BigCommerce GET /v3/settings/storefront/security. |
| `settings.getSettingsStorefrontSeo` | `bigcommerce.api.settings.getSettingsStorefrontSeo` | `read` | Get Storefront SEO Settings. BigCommerce GET /v3/settings/storefront/seo. |
| `settings.getSettingsStorefrontStatus` | `bigcommerce.api.settings.getSettingsStorefrontStatus` | `read` | Get Storefront Status. BigCommerce GET /v3/settings/storefront/status. |
| `settings.getSettingsStoreProfile` | `bigcommerce.api.settings.getSettingsStoreProfile` | `read` | Get Store Profile Settings. BigCommerce GET /v3/settings/store/profile. |
| `settings.updateAnalyticsProvider` | `bigcommerce.api.settings.updateAnalyticsProvider` | `write` | Update Web Analytics Provider. BigCommerce PUT /v3/settings/analytics/{id}. |
| `settings.updateSettingsCatalog` | `bigcommerce.api.settings.updateSettingsCatalog` | `write` | Update Catalog Settings. BigCommerce PUT /v3/settings/catalog. |
| `settings.updateSettingsEmailStatuses` | `bigcommerce.api.settings.updateSettingsEmailStatuses` | `write` | Update Transactional Email Settings. BigCommerce PUT /v3/settings/email-statuses. |
| `settings.updateSettingsEnabledSearchFilters` | `bigcommerce.api.settings.updateSettingsEnabledSearchFilters` | `write` | Update Enabled Filters. BigCommerce PUT /v3/settings/search/filters. |
| `settings.updateSettingsInventory` | `bigcommerce.api.settings.updateSettingsInventory` | `write` | Update Inventory Settings. BigCommerce PUT /v3/settings/inventory. |
| `settings.updateSettingsInventoryNotifications` | `bigcommerce.api.settings.updateSettingsInventoryNotifications` | `write` | Update Inventory Notifications Settings. BigCommerce PUT /v3/settings/inventory/notifications. |
| `settings.updateSettingsLocale` | `bigcommerce.api.settings.updateSettingsLocale` | `write` | Update Locale Settings. BigCommerce PUT /v3/settings/store/locale. |
| `settings.updateSettingsLogo` | `bigcommerce.api.settings.updateSettingsLogo` | `write` | Update Store Logo Settings. BigCommerce PUT /v3/settings/logo. |
| `settings.updateSettingsMeasurementUnits` | `bigcommerce.api.settings.updateSettingsMeasurementUnits` | `write` | Update Units of Measurement Settings. BigCommerce PUT /v3/settings/store/units-of-measurement. |
| `settings.updateSettingsRobotsTxt` | `bigcommerce.api.settings.updateSettingsRobotsTxt` | `write` | Update Robots.txt Settings. BigCommerce PUT /v3/settings/storefront/robotstxt. |
| `settings.updateSettingsStorefrontCategory` | `bigcommerce.api.settings.updateSettingsStorefrontCategory` | `write` | Update Storefront Category Settings. BigCommerce PUT /v3/settings/storefront/category. |
| `settings.updateSettingsStorefrontProduct` | `bigcommerce.api.settings.updateSettingsStorefrontProduct` | `write` | Update Storefront Product Settings. BigCommerce PUT /v3/settings/storefront/product. |
| `settings.updateSettingsStorefrontSearch` | `bigcommerce.api.settings.updateSettingsStorefrontSearch` | `write` | Update Storefront Search Settings. BigCommerce PUT /v3/settings/storefront/search. |
| `settings.updateSettingsStorefrontSecurity` | `bigcommerce.api.settings.updateSettingsStorefrontSecurity` | `write` | Update Storefront Security Settings. BigCommerce PUT /v3/settings/storefront/security. |
| `settings.updateSettingsStorefrontSeo` | `bigcommerce.api.settings.updateSettingsStorefrontSeo` | `write` | Update Storefront SEO Settings. BigCommerce PUT /v3/settings/storefront/seo. |
| `settings.updateSettingsStorefrontStatus` | `bigcommerce.api.settings.updateSettingsStorefrontStatus` | `write` | Update Storefront Status. BigCommerce PUT /v3/settings/storefront/status. |
| `settings.updateSettingsStoreProfile` | `bigcommerce.api.settings.updateSettingsStoreProfile` | `write` | Update Store Profile Settings. BigCommerce PUT /v3/settings/store/profile. |
| `settings.upsertSettingsFiltersContexts` | `bigcommerce.api.settings.upsertSettingsFiltersContexts` | `write` | Upsert Contextual Filters. BigCommerce PUT /v3/settings/search/filters/contexts. |
| `shipping.createCarrierConnection` | `bigcommerce.api.shipping.createCarrierConnection` | `write` | Create Carrier Connection. BigCommerce POST /v2/shipping/carrier/connection. |
| `shipping.createShippingMethod` | `bigcommerce.api.shipping.createShippingMethod` | `write` | Create Shipping Method. BigCommerce POST /v2/shipping/zones/{zone_id}/methods. |
| `shipping.createShippingZones` | `bigcommerce.api.shipping.createShippingZones` | `write` | Create Shipping Zone. BigCommerce POST /v2/shipping/zones. |
| `shipping.deleteCarrierConnection` | `bigcommerce.api.shipping.deleteCarrierConnection` | `destructive` | Delete Carrier Connection. BigCommerce DELETE /v2/shipping/carrier/connection. |
| `shipping.deleteCustomsInformation` | `bigcommerce.api.shipping.deleteCustomsInformation` | `destructive` | Delete Customs Information. BigCommerce DELETE /v3/shipping/products/customs-information. |
| `shipping.deleteShippingMethod` | `bigcommerce.api.shipping.deleteShippingMethod` | `destructive` | Delete Shipping Method. BigCommerce DELETE /v2/shipping/zones/{zone_id}/methods/{method_id}. |
| `shipping.deleteShippingZone` | `bigcommerce.api.shipping.deleteShippingZone` | `destructive` | Delete Shipping Zone. BigCommerce DELETE /v2/shipping/zones/{id}. |
| `shipping.getChannelShippingSettings` | `bigcommerce.api.shipping.getChannelShippingSettings` | `read` | Get Shipping Settings per Channel. BigCommerce GET /v3/shipping/settings/channels/{channel_id}. |
| `shipping.getCustomsInformation` | `bigcommerce.api.shipping.getCustomsInformation` | `read` | List Customs Information. BigCommerce GET /v3/shipping/products/customs-information. |
| `shipping.getShippingMethod` | `bigcommerce.api.shipping.getShippingMethod` | `read` | Get Shipping Method. BigCommerce GET /v2/shipping/zones/{zone_id}/methods/{method_id}. |
| `shipping.getShippingSettings` | `bigcommerce.api.shipping.getShippingSettings` | `read` | Get Shipping Settings. BigCommerce GET /v3/shipping/settings. |
| `shipping.getShippingZone` | `bigcommerce.api.shipping.getShippingZone` | `read` | Get Shipping Zone. BigCommerce GET /v2/shipping/zones/{id}. |
| `shipping.getShippingZoneMethods` | `bigcommerce.api.shipping.getShippingZoneMethods` | `read` | List Shipping Methods in Zone. BigCommerce GET /v2/shipping/zones/{zone_id}/methods. |
| `shipping.getShippingZones` | `bigcommerce.api.shipping.getShippingZones` | `read` | List Shipping Zones. BigCommerce GET /v2/shipping/zones. |
| `shipping.updateCarrierConnection` | `bigcommerce.api.shipping.updateCarrierConnection` | `write` | Update Carrier Connection. BigCommerce PUT /v2/shipping/carrier/connection. |
| `shipping.updateChannelShippingSettings` | `bigcommerce.api.shipping.updateChannelShippingSettings` | `write` | Update Shipping Settings per Channel. BigCommerce PUT /v3/shipping/settings/channels/{channel_id}. |
| `shipping.updateCustomsInformation` | `bigcommerce.api.shipping.updateCustomsInformation` | `write` | Upsert Customs Information. BigCommerce PUT /v3/shipping/products/customs-information. |
| `shipping.updateShippingMethod` | `bigcommerce.api.shipping.updateShippingMethod` | `write` | Update Shipping Method. BigCommerce PUT /v2/shipping/zones/{zone_id}/methods/{method_id}. |
| `shipping.updateShippingSettings` | `bigcommerce.api.shipping.updateShippingSettings` | `write` | Update Shipping Settings. BigCommerce PUT /v3/shipping/settings. |
| `shipping.updateShippingZone` | `bigcommerce.api.shipping.updateShippingZone` | `write` | Update Shipping Zone. BigCommerce PUT /v2/shipping/zones/{id}. |
| `shopperProfiles.deleteStoreShopperProfile` | `bigcommerce.api.shopperProfiles.deleteStoreShopperProfile` | `destructive` | Delete Shopper Profiles. BigCommerce DELETE /v3/shopper-profiles. |
| `shopperProfiles.getListShopperProfile` | `bigcommerce.api.shopperProfiles.getListShopperProfile` | `read` | List Segments for Shopper Profile. BigCommerce GET /v3/shopper-profiles/{shopperProfileId}/segments. |
| `shopperProfiles.getShopperList` | `bigcommerce.api.shopperProfiles.getShopperList` | `read` | List Shopper Profiles. BigCommerce GET /v3/shopper-profiles. |
| `shopperProfiles.shopperProfilesRequest` | `bigcommerce.api.shopperProfiles.shopperProfilesRequest` | `write` | Create Shopper Profiles. BigCommerce POST /v3/shopper-profiles. |
| `sites.create` | `bigcommerce.api.sites.create` | `write` | Create Site. BigCommerce POST /v3/sites. |
| `sites.createSiteRoute` | `bigcommerce.api.sites.createSiteRoute` | `write` | Create Site Route. BigCommerce POST /v3/sites/{site_id}/routes. |
| `sites.delete` | `bigcommerce.api.sites.delete` | `destructive` | Delete Site. BigCommerce DELETE /v3/sites/{site_id}. |
| `sites.deleteSiteRoute` | `bigcommerce.api.sites.deleteSiteRoute` | `destructive` | Delete Site Route. BigCommerce DELETE /v3/sites/{site_id}/routes/{route_id}. |
| `sites.get` | `bigcommerce.api.sites.get` | `read` | Get Site. BigCommerce GET /v3/sites/{site_id}. |
| `sites.getSiteCertificate` | `bigcommerce.api.sites.getSiteCertificate` | `read` | Get Site’s SSL TLS Certificate Information. BigCommerce GET /v3/sites/{site_id}/certificate. |
| `sites.getSiteRoute` | `bigcommerce.api.sites.getSiteRoute` | `read` | Get Site Route. BigCommerce GET /v3/sites/{site_id}/routes/{route_id}. |
| `sites.getSiteRoutes` | `bigcommerce.api.sites.getSiteRoutes` | `read` | Get Site’s Routes. BigCommerce GET /v3/sites/{site_id}/routes. |
| `sites.getSitesCertificates` | `bigcommerce.api.sites.getSitesCertificates` | `read` | List Site Certificates. BigCommerce GET /v3/sites/certificates. |
| `sites.list` | `bigcommerce.api.sites.list` | `read` | List Sites. BigCommerce GET /v3/sites. |
| `sites.update` | `bigcommerce.api.sites.update` | `write` | Update Site. BigCommerce PUT /v3/sites/{site_id}. |
| `sites.updateSiteRoute` | `bigcommerce.api.sites.updateSiteRoute` | `write` | Update Site Route. BigCommerce PUT /v3/sites/{site_id}/routes/{route_id}. |
| `sites.updateSiteRoutes` | `bigcommerce.api.sites.updateSiteRoutes` | `write` | Update Site’s Routes. BigCommerce PUT /v3/sites/{site_id}/routes. |
| `sites.upsertSiteCertificate` | `bigcommerce.api.sites.upsertSiteCertificate` | `write` | Upsert Site’s SSL TLS Certificate Information. BigCommerce PUT /v3/sites/{site_id}/certificate. |
| `store.createStoresMetafields` | `bigcommerce.api.store.createStoresMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/store/metafields. |
| `store.deleteStoreMetafield` | `bigcommerce.api.store.deleteStoreMetafield` | `destructive` | Delete Metafield. BigCommerce DELETE /v3/store/metafields/{metafieldId}. |
| `store.deleteStoreMetafields` | `bigcommerce.api.store.deleteStoreMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/store/metafields. |
| `store.getStoreInformation` | `bigcommerce.api.store.getStoreInformation` | `read` | Get Store Information. BigCommerce GET /v2/store. |
| `store.getStoreMetafield` | `bigcommerce.api.store.getStoreMetafield` | `read` | Get Store Metafield. BigCommerce GET /v3/store/metafields/{metafieldId}. |
| `store.getStoreMetafields` | `bigcommerce.api.store.getStoreMetafields` | `read` | List Store Metafields. BigCommerce GET /v3/store/metafields. |
| `store.getStoreStaffActionLogs` | `bigcommerce.api.store.getStoreStaffActionLogs` | `read` | List Staff Action Logs. BigCommerce GET /v3/store/stafflogs. |
| `store.getStoreSystemLogs` | `bigcommerce.api.store.getStoreSystemLogs` | `read` | List System Logs. BigCommerce GET /v3/store/systemlogs. |
| `store.updateStoreMetafield` | `bigcommerce.api.store.updateStoreMetafield` | `write` | Update Store Metafield. BigCommerce PUT /v3/store/metafields/{metafieldId}. |
| `store.updateStoreMetafields` | `bigcommerce.api.store.updateStoreMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/store/metafields. |
| `storefront.createRedirectExportJob` | `bigcommerce.api.storefront.createRedirectExportJob` | `write` | Create Redirects Export Job. BigCommerce POST /v3/storefront/redirects/imex/export. |
| `storefront.createRedirectImportJob` | `bigcommerce.api.storefront.createRedirectImportJob` | `write` | Create Redirects Import Job. BigCommerce POST /v3/storefront/redirects/imex/import. |
| `storefront.deleteCustomTemplateAssociations` | `bigcommerce.api.storefront.deleteCustomTemplateAssociations` | `destructive` | Delete Custom Template Associations. BigCommerce DELETE /v3/storefront/custom-template-associations. |
| `storefront.deleteRedirects` | `bigcommerce.api.storefront.deleteRedirects` | `destructive` | Delete Redirects. BigCommerce DELETE /v3/storefront/redirects. |
| `storefront.getCustomTemplateAssociations` | `bigcommerce.api.storefront.getCustomTemplateAssociations` | `read` | List Custom Template Associations. BigCommerce GET /v3/storefront/custom-template-associations. |
| `storefront.getRedirectExportDownload` | `bigcommerce.api.storefront.getRedirectExportDownload` | `read` | Download Redirect Export. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/download. |
| `storefront.getRedirectExportEvents` | `bigcommerce.api.storefront.getRedirectExportEvents` | `read` | Open Redirect Export Event Stream. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/events. |
| `storefront.getRedirectImportEvents` | `bigcommerce.api.storefront.getRedirectImportEvents` | `read` | Open Redirect Import Event Stream. BigCommerce GET /v3/storefront/redirects/imex/import/{uuid}/events. |
| `storefront.getRedirectImportExportJobs` | `bigcommerce.api.storefront.getRedirectImportExportJobs` | `read` | List Redirect Import-Export Jobs. BigCommerce GET /v3/storefront/redirects/imex/jobs. |
| `storefront.getRedirects` | `bigcommerce.api.storefront.getRedirects` | `read` | List Redirects. BigCommerce GET /v3/storefront/redirects. |
| `storefront.upsertCustomTemplateAssociations` | `bigcommerce.api.storefront.upsertCustomTemplateAssociations` | `write` | Upsert Custom Template Associations. BigCommerce PUT /v3/storefront/custom-template-associations. |
| `storefront.upsertRedirects` | `bigcommerce.api.storefront.upsertRedirects` | `write` | Upsert Redirects. BigCommerce PUT /v3/storefront/redirects. |
| `storefrontTokens.createPrivateToken` | `bigcommerce.api.storefrontTokens.createPrivateToken` | `write` | Create a private API token. BigCommerce POST /v3/storefront/api-token-private. |
| `storefrontTokens.createToken` | `bigcommerce.api.storefrontTokens.createToken` | `write` | Create a token. BigCommerce POST /v3/storefront/api-token. |
| `storefrontTokens.createTokenWithCustomerImpersonation` | `bigcommerce.api.storefrontTokens.createTokenWithCustomerImpersonation` | `write` | Create a token. BigCommerce POST /v3/storefront/api-token-customer-impersonation. |
| `storefrontTokens.listCustomerImpersonationTokens` | `bigcommerce.api.storefrontTokens.listCustomerImpersonationTokens` | `read` | List customer impersonation tokens. BigCommerce GET /v3/storefront/api-token-customer-impersonation. |
| `storefrontTokens.listPrivateTokens` | `bigcommerce.api.storefrontTokens.listPrivateTokens` | `read` | List private tokens. BigCommerce GET /v3/storefront/api-token-private. |
| `storefrontTokens.listTokens` | `bigcommerce.api.storefrontTokens.listTokens` | `read` | List tokens. BigCommerce GET /v3/storefront/api-token. |
| `storefrontTokens.revokeAllCustomerImpersonationTokens` | `bigcommerce.api.storefrontTokens.revokeAllCustomerImpersonationTokens` | `write` | Revoke all customer impersonation tokens. BigCommerce POST /v3/storefront/api-token-customer-impersonation/revoke-all. |
| `storefrontTokens.revokeAllPrivateTokens` | `bigcommerce.api.storefrontTokens.revokeAllPrivateTokens` | `write` | Revoke all private tokens. BigCommerce POST /v3/storefront/api-token-private/revoke-all. |
| `storefrontTokens.revokeAllTokens` | `bigcommerce.api.storefrontTokens.revokeAllTokens` | `write` | Revoke all tokens. BigCommerce POST /v3/storefront/api-token/revoke-all. |
| `storefrontTokens.revokeCustomerImpersonationTokenByJti` | `bigcommerce.api.storefrontTokens.revokeCustomerImpersonationTokenByJti` | `destructive` | Revoke a customer impersonation token by ID. BigCommerce DELETE /v3/storefront/api-token-customer-impersonation/{jti}. |
| `storefrontTokens.revokePrivateTokenByJti` | `bigcommerce.api.storefrontTokens.revokePrivateTokenByJti` | `destructive` | Revoke a private token by ID. BigCommerce DELETE /v3/storefront/api-token-private/{jti}. |
| `storefrontTokens.revokeToken` | `bigcommerce.api.storefrontTokens.revokeToken` | `destructive` | Revoke a token. BigCommerce DELETE /v3/storefront/api-token. |
| `storefrontTokens.revokeTokenByJti` | `bigcommerce.api.storefrontTokens.revokeTokenByJti` | `destructive` | Revoke a token by ID. BigCommerce DELETE /v3/storefront/api-token/{jti}. |
| `summary.getCatalogSummary` | `bigcommerce.api.summary.getCatalogSummary` | `read` | Get Catalog Summary. BigCommerce GET /v3/catalog/summary. |
| `tax.createTaxProperties` | `bigcommerce.api.tax.createTaxProperties` | `write` | Create Tax Properties. BigCommerce POST /v3/tax/properties. |
| `tax.createTaxRates` | `bigcommerce.api.tax.createTaxRates` | `write` | Create Tax Rates. BigCommerce POST /v3/tax/rates. |
| `tax.createTaxZones` | `bigcommerce.api.tax.createTaxZones` | `write` | Create Tax Zones. BigCommerce POST /v3/tax/zones. |
| `tax.deleteProductTaxProperties` | `bigcommerce.api.tax.deleteProductTaxProperties` | `destructive` | Delete Product Tax Properties. BigCommerce DELETE /v3/tax/products/properties. |
| `tax.deleteTaxCustomers` | `bigcommerce.api.tax.deleteTaxCustomers` | `destructive` | Delete Tax Customers. BigCommerce DELETE /v3/tax/customers. |
| `tax.deleteTaxProperties` | `bigcommerce.api.tax.deleteTaxProperties` | `destructive` | Delete Tax Properties. BigCommerce DELETE /v3/tax/properties. |
| `tax.deleteTaxRates` | `bigcommerce.api.tax.deleteTaxRates` | `destructive` | Delete Tax Rates. BigCommerce DELETE /v3/tax/rates. |
| `tax.deleteTaxZones` | `bigcommerce.api.tax.deleteTaxZones` | `destructive` | Delete Tax Zones. BigCommerce DELETE /v3/tax/zones. |
| `tax.getProductsTaxProperties` | `bigcommerce.api.tax.getProductsTaxProperties` | `read` | List Product Tax Properties. BigCommerce GET /v3/tax/products/properties. |
| `tax.getTaxCustomers` | `bigcommerce.api.tax.getTaxCustomers` | `read` | List Tax Customers. BigCommerce GET /v3/tax/customers. |
| `tax.getTaxProperties` | `bigcommerce.api.tax.getTaxProperties` | `read` | List Tax Properties. BigCommerce GET /v3/tax/properties. |
| `tax.getTaxRates` | `bigcommerce.api.tax.getTaxRates` | `read` | List Tax Rates. BigCommerce GET /v3/tax/rates. |
| `tax.getTaxSettings` | `bigcommerce.api.tax.getTaxSettings` | `read` | Get Tax Settings. BigCommerce GET /v3/tax/settings. |
| `tax.getTaxZones` | `bigcommerce.api.tax.getTaxZones` | `read` | List Tax Zones. BigCommerce GET /v3/tax/zones. |
| `tax.taxClassBatchDelete` | `bigcommerce.api.tax.taxClassBatchDelete` | `destructive` | Delete tax classes. BigCommerce DELETE /v3/tax/classes. |
| `tax.taxClassBatchPost` | `bigcommerce.api.tax.taxClassBatchPost` | `write` | Create tax classes. BigCommerce POST /v3/tax/classes. |
| `tax.taxClassBatchPut` | `bigcommerce.api.tax.taxClassBatchPut` | `write` | Update tax classes. BigCommerce PUT /v3/tax/classes. |
| `tax.updateProductTaxProperties` | `bigcommerce.api.tax.updateProductTaxProperties` | `write` | Update Product Tax Properties. BigCommerce PUT /v3/tax/products/properties. |
| `tax.updateTaxCustomers` | `bigcommerce.api.tax.updateTaxCustomers` | `write` | Update Tax Customers. BigCommerce PUT /v3/tax/customers. |
| `tax.updateTaxProperties` | `bigcommerce.api.tax.updateTaxProperties` | `write` | Update Tax Properties. BigCommerce PUT /v3/tax/properties. |
| `tax.updateTaxRates` | `bigcommerce.api.tax.updateTaxRates` | `write` | Update Tax Rates. BigCommerce PUT /v3/tax/rates. |
| `tax.updateTaxSettings` | `bigcommerce.api.tax.updateTaxSettings` | `write` | Update Tax Settings. BigCommerce PUT /v3/tax/settings. |
| `tax.updateTaxZones` | `bigcommerce.api.tax.updateTaxZones` | `write` | Update Tax Zones. BigCommerce PUT /v3/tax/zones. |
| `tax.zoneCheck` | `bigcommerce.api.tax.zoneCheck` | `write` | Check Zone for Address. BigCommerce POST /v3/tax/zonecheck. |
| `taxClasses.getTaxClass` | `bigcommerce.api.taxClasses.getTaxClass` | `read` | Get Tax Class. BigCommerce GET /v2/tax_classes/{id}. |
| `taxClasses.list` | `bigcommerce.api.taxClasses.list` | `read` | List Tax Classes. BigCommerce GET /v2/tax_classes. |
| `themes.activateStoreTheme` | `bigcommerce.api.themes.activateStoreTheme` | `destructive` | Activate Theme. BigCommerce POST /v3/themes/actions/activate. |
| `themes.deleteStoreTheme` | `bigcommerce.api.themes.deleteStoreTheme` | `destructive` | Delete Theme. BigCommerce DELETE /v3/themes/{uuid}. |
| `themes.downloadStoreTheme` | `bigcommerce.api.themes.downloadStoreTheme` | `write` | Download Theme. BigCommerce POST /v3/themes/{uuid}/actions/download. |
| `themes.getStoreTheme` | `bigcommerce.api.themes.getStoreTheme` | `read` | Get Theme. BigCommerce GET /v3/themes/{uuid}. |
| `themes.getStoreThemeJob` | `bigcommerce.api.themes.getStoreThemeJob` | `read` | Get Theme Job. BigCommerce GET /v3/themes/jobs/{job_id}. |
| `themes.getStoreThemes` | `bigcommerce.api.themes.getStoreThemes` | `read` | List Themes. BigCommerce GET /v3/themes. |
| `themes.getThemeConfiguration` | `bigcommerce.api.themes.getThemeConfiguration` | `read` | Get Theme Configuration. BigCommerce GET /v3/themes/{uuid}/configurations. |
| `themes.getThemeCustomTemplates` | `bigcommerce.api.themes.getThemeCustomTemplates` | `read` | List Custom Templates. BigCommerce GET /v3/themes/custom-templates/{version_uuid}. |
| `themes.uploadStoreTheme` | `bigcommerce.api.themes.uploadStoreTheme` | `write` | Upload Theme. BigCommerce POST /v3/themes. |
| `themes.validateThemeConfiguration` | `bigcommerce.api.themes.validateThemeConfiguration` | `write` | Validate Theme Configuration. BigCommerce POST /v3/themes/{uuid}/configurations/validate. |
| `time.getSystemTimestamp` | `bigcommerce.api.time.getSystemTimestamp` | `read` | Get System Timestamp. BigCommerce GET /v2/time. |
| `trees.createCategories` | `bigcommerce.api.trees.createCategories` | `write` | Create Categories. BigCommerce POST /v3/catalog/trees/categories. |
| `trees.deleteCategoryTrees` | `bigcommerce.api.trees.deleteCategoryTrees` | `destructive` | Delete Category Trees. BigCommerce DELETE /v3/catalog/trees. |
| `trees.deleteTreeCategories` | `bigcommerce.api.trees.deleteTreeCategories` | `destructive` | Delete Categories. BigCommerce DELETE /v3/catalog/trees/categories. |
| `trees.getAllCategories` | `bigcommerce.api.trees.getAllCategories` | `read` | List Categories. BigCommerce GET /v3/catalog/trees/categories. |
| `trees.getCategoryTree` | `bigcommerce.api.trees.getCategoryTree` | `read` | Get Category Tree. BigCommerce GET /v3/catalog/trees/{tree_id}/categories. |
| `trees.getCategoryTrees` | `bigcommerce.api.trees.getCategoryTrees` | `read` | List Category Trees. BigCommerce GET /v3/catalog/trees. |
| `trees.updateCategories` | `bigcommerce.api.trees.updateCategories` | `write` | Update Categories. BigCommerce PUT /v3/catalog/trees/categories. |
| `trees.upsertCategoryTrees` | `bigcommerce.api.trees.upsertCategoryTrees` | `write` | Upsert Category Trees. BigCommerce PUT /v3/catalog/trees. |
| `variants.createVariantsMetafields` | `bigcommerce.api.variants.createVariantsMetafields` | `write` | Create Multiple Metafields. BigCommerce POST /v3/catalog/variants/metafields. |
| `variants.deleteVariantsMetafields` | `bigcommerce.api.variants.deleteVariantsMetafields` | `destructive` | Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/variants/metafields. |
| `variants.getVariantsMetafields` | `bigcommerce.api.variants.getVariantsMetafields` | `read` | List Multiple Product Variant Metafields. BigCommerce GET /v3/catalog/variants/metafields. |
| `variants.list` | `bigcommerce.api.variants.list` | `read` | List Variants. BigCommerce GET /v3/catalog/variants. |
| `variants.updateVariantsBatch` | `bigcommerce.api.variants.updateVariantsBatch` | `write` | Update Variants (batch). BigCommerce PUT /v3/catalog/variants. |
| `variants.updateVariantsMetafields` | `bigcommerce.api.variants.updateVariantsMetafields` | `write` | Update Multiple Metafields. BigCommerce PUT /v3/catalog/variants/metafields. |
| `webhooks.create` | `bigcommerce.api.webhooks.create` | `write` | Create Webhook. BigCommerce POST /v3/hooks. |
| `webhooks.delete` | `bigcommerce.api.webhooks.delete` | `destructive` | Delete Webhook. BigCommerce DELETE /v3/hooks/{webhook_id}. |
| `webhooks.get` | `bigcommerce.api.webhooks.get` | `read` | Get Webhook. BigCommerce GET /v3/hooks/{webhook_id}. |
| `webhooks.getHooksAdmin` | `bigcommerce.api.webhooks.getHooksAdmin` | `read` | Get Admin Info. BigCommerce GET /v3/hooks/admin. |
| `webhooks.list` | `bigcommerce.api.webhooks.list` | `read` | List Webhooks. BigCommerce GET /v3/hooks. |
| `webhooks.update` | `bigcommerce.api.webhooks.update` | `write` | Update Webhook. BigCommerce PUT /v3/hooks/{webhook_id}. |
| `webhooks.updateHooksAdmin` | `bigcommerce.api.webhooks.updateHooksAdmin` | `write` | Upsert Email Notifications. BigCommerce PUT /v3/hooks/admin. |
| `wishlists.addWishlistItem` | `bigcommerce.api.wishlists.addWishlistItem` | `write` | Add Wishlist Item. BigCommerce POST /v3/wishlists/{wishlist_id}/items. |
| `wishlists.create` | `bigcommerce.api.wishlists.create` | `write` | Create Wishlist. BigCommerce POST /v3/wishlists. |
| `wishlists.delete` | `bigcommerce.api.wishlists.delete` | `destructive` | Delete Wishlist. BigCommerce DELETE /v3/wishlists/{wishlist_id}. |
| `wishlists.deleteWishlistItem` | `bigcommerce.api.wishlists.deleteWishlistItem` | `destructive` | Delete Wishlist Item. BigCommerce DELETE /v3/wishlists/{wishlist_id}/items/{item_id}. |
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
