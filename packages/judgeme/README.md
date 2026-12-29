# @corsair-dev/judgeme

Manage a Judge.me store through 33 operations and receive signed webhooks.

## Install

```bash
pnpm add @corsair-dev/judgeme
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `privateReplies.send` | `judgeme.api.privateReplies.send` | `destructive` | Create. Judge.me POST /private_replies. |
| `replies.create` | `judgeme.api.replies.create` | `destructive` | Create. Judge.me POST /replies. |
| `reviewers.get` | `judgeme.api.reviewers.get` | `read` | Get. Judge.me GET /reviewers/{id}. |
| `reviewers.requestData` | `judgeme.api.reviewers.requestData` | `destructive` | Data Request. Judge.me POST /reviewers/data_request. |
| `reviewers.update` | `judgeme.api.reviewers.update` | `write` | Update. Judge.me PUT /reviewers/{id}. |
| `reviewRequests.send` | `judgeme.api.reviewRequests.send` | `destructive` | Send a manual review request. Judge.me POST /api/orders/send_manual_review_request. |
| `reviews.count` | `judgeme.api.reviews.count` | `read` | Count. Judge.me GET /reviews/count. |
| `reviews.create` | `judgeme.api.reviews.create` | `destructive` | Create. Judge.me POST /reviews. |
| `reviews.get` | `judgeme.api.reviews.get` | `read` | Get. Judge.me GET /reviews/{id}. |
| `reviews.list` | `judgeme.api.reviews.list` | `read` | Index. Judge.me GET /reviews. |
| `reviews.update` | `judgeme.api.reviews.update` | `destructive` | Update. Judge.me PUT /reviews/{id}. |
| `settings.get` | `judgeme.api.settings.get` | `read` | Index. Judge.me GET /settings. |
| `shops.delete` | `judgeme.api.shops.delete` | `destructive` | Uninstall shop from Judge.me. Judge.me DELETE /shops. |
| `shops.get` | `judgeme.api.shops.get` | `read` | Get current shop's info. Judge.me GET /shops/info. |
| `shops.update` | `judgeme.api.shops.update` | `write` | Update current shop. Judge.me PUT /shops. |
| `webhooks.create` | `judgeme.api.webhooks.create` | `write` | Create. Judge.me POST /webhooks. |
| `webhooks.createMany` | `judgeme.api.webhooks.createMany` | `write` | Bulk Create. Judge.me POST /webhooks/bulk_create. |
| `webhooks.deleteMany` | `judgeme.api.webhooks.deleteMany` | `destructive` | Delete. Judge.me DELETE /webhooks. |
| `webhooks.get` | `judgeme.api.webhooks.get` | `read` | Get. Judge.me GET /webhooks/{id}. |
| `webhooks.list` | `judgeme.api.webhooks.list` | `read` | Index. Judge.me GET /webhooks. |
| `webhooks.update` | `judgeme.api.webhooks.update` | `write` | Update. Judge.me PUT /webhooks/{id}. |
| `widgets.countAllReviews` | `judgeme.api.widgets.countAllReviews` | `read` | Total number of all reviews. Judge.me GET /widgets/all_reviews_count. |
| `widgets.countShopReviews` | `judgeme.api.widgets.countShopReviews` | `read` | Total number of shop-level reviews. Judge.me GET /widgets/shop_reviews_count. |
| `widgets.getAllReviewsPage` | `judgeme.api.widgets.getAllReviewsPage` | `read` | All Reviews Page. Judge.me GET /widgets/all_reviews_page. |
| `widgets.getAllReviewsRating` | `judgeme.api.widgets.getAllReviewsRating` | `read` | Average rating of all reviews. Judge.me GET /widgets/all_reviews_rating. |
| `widgets.getFeaturedCarousel` | `judgeme.api.widgets.getFeaturedCarousel` | `read` | Featured Reviews Carousel. Judge.me GET /widgets/featured_carousel. |
| `widgets.getPreviewBadge` | `judgeme.api.widgets.getPreviewBadge` | `read` | Product Preview Badge. Judge.me GET /widgets/preview_badge. |
| `widgets.getProductReviews` | `judgeme.api.widgets.getProductReviews` | `read` | Product Review Widget. Judge.me GET /widgets/product_review. |
| `widgets.getReviewsTab` | `judgeme.api.widgets.getReviewsTab` | `read` | Floating Reviews Tab. Judge.me GET /widgets/reviews_tab. |
| `widgets.getSettings` | `judgeme.api.widgets.getSettings` | `read` | Widget settings of the shop. Judge.me GET /widgets/settings. |
| `widgets.getShopReviewsRating` | `judgeme.api.widgets.getShopReviewsRating` | `read` | Average rating of shop-level reviews. Judge.me GET /widgets/shop_reviews_rating. |
| `widgets.getVerifiedBadge` | `judgeme.api.widgets.getVerifiedBadge` | `read` | Verified Reviews Count Badge. Judge.me GET /widgets/verified_badge. |
| `widgets.renderHtml` | `judgeme.api.widgets.renderHtml` | `read` | Miracle HTML 🪄. Judge.me GET /widgets/html_miracle. |

## Auth

Auth: the store's private API token (the default), OAuth with your own Judge.me app (`oauth_2`), or sign-in through Corsair Hub (`managed`). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/judgeme

## License

Apache-2.0
