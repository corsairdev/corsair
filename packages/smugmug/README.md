# @corsair-dev/smugmug

SmugMug API v2 integration for Corsair. The package validates endpoint inputs and the provider response envelope with Zod, signs requests using OAuth 1.0a HMAC-SHA1, and redacts request and response data from propagated HTTP errors.

## Install

```bash
pnpm add @corsair-dev/smugmug
```

## Authentication

SmugMug uses OAuth 1.0a. Corsair stores four values from your own SmugMug account:

| Field | Where SmugMug shows it |
| --- | --- |
| `api_key`, `api_secret` | [Apply for an API key](https://api.smugmug.com/api/developer/apply), then Account Settings > Me > API Keys |
| `access_token`, `access_token_secret` | Account Settings > Privacy > Authorized Services > Token, next to your app |

The API key alone reads public galleries. The other three are needed for private galleries, uploads and every other change. They go together: with only some of them, a call names the one that is missing.

In code, `smugmug({ key })` takes the API key, or JSON with `consumerKey`, `consumerSecret`, `accessToken` and `accessTokenSecret`. The same JSON stored as `api_key` also works.

SmugMug access tokens do not expire unless revoked. Never commit credential values.

## Operations

Each listed method/path was checked against SmugMug's [static API reference](https://api.smugmug.com/api/v2/doc/reference/index.html) and/or the [Live API Browser](https://api.smugmug.com/api/v2). The browser's `?_verbosity=3` response includes each route's `EndpointType`, available methods, request parameters, and response envelope. Inputs and outputs are registered with strict Zod schemas in `endpoints/types.ts`; every row below is also asserted in `endpoints.test.ts`.

| Operation | Method and path | Contract source |
| --- | --- | --- |
| `user.get` | `GET /api/v2/user/{nickname}` | [User](https://api.smugmug.com/api/v2/doc/reference/user.html) |
| `user.rootNode` | `GET /api/v2/user/{nickname}!rootnode` | [User](https://api.smugmug.com/api/v2/doc/reference/user.html) |
| `user.albums` | `GET /api/v2/user/{nickname}!albums` | [User / Live Browser](https://api.smugmug.com/api/v2/user/cmac!albums?_verbosity=3) |
| `user.recentImages` | `GET /api/v2/user/{nickname}!recentimages` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!recentimages?_verbosity=3) |
| `user.geoMedia` | `GET /api/v2/user/{nickname}!geomedia` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!geomedia?_verbosity=3) |
| `user.popularMedia` | `GET /api/v2/user/{nickname}!popularmedia` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!popularmedia?_verbosity=3) |
| `user.imageSearch` | `GET /api/v2/user/{nickname}!imagesearch` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!imagesearch?_verbosity=3) |
| `user.featuredAlbums` | `GET /api/v2/user/{nickname}!featuredalbums` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!featuredalbums?_verbosity=3) |
| `user.topKeywords` | `GET /api/v2/user/{nickname}!topkeywords` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!topkeywords?_verbosity=3) |
| `user.features` | `GET /api/v2/user/{nickname}!features` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!features?_verbosity=3) |
| `user.siteSettings` | `GET /api/v2/user/{nickname}!sitesettings` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!sitesettings?_verbosity=3) |
| `user.urlPathLookup` | `GET /api/v2/user/{nickname}!urlpathlookup` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!urlpathlookup?urlpath=%2FSmugMug) |
| `user.bioImage` | `GET /api/v2/user/{nickname}!bioimage` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!bioimage?_verbosity=3) |
| `user.coverImage` | `GET /api/v2/user/{nickname}!coverimage` | [Live Browser](https://api.smugmug.com/api/v2/user/cmac!coverimage?_verbosity=3) |
| `user.authUser` | `GET /api/v2!authuser` | [User](https://api.smugmug.com/api/v2/doc/reference/user.html); OAuth-session route |
| `user.siteUser` | `GET /api/v2!siteuser` | [User](https://api.smugmug.com/api/v2/doc/reference/user.html); domain-session route |
| `search.albums` | `GET /api/v2/album!search` | [Live Browser](https://api.smugmug.com/api/v2/album!search?Scope=%2Fapi%2Fv2%2Fuser%2Fcmac) |
| `search.nodes` | `GET /api/v2/node!search` | [Live Browser](https://api.smugmug.com/api/v2/node!search?Scope=%2Fapi%2Fv2%2Fuser%2Fcmac) |
| `search.images` | `GET /api/v2/image!search` | [Live Browser](https://api.smugmug.com/api/v2/image!search?Scope=%2Fapi%2Fv2%2Fuser%2Fcmac) |
| `lookup.nicknameUrlPath` | `GET /api/v2!nicknameurlpathlookup` | [Live Browser](https://api.smugmug.com/api/v2!nicknameurlpathlookup?nickname=cmac&urlpath=%2FSmugMug) |
| `lookup.webUri` | `GET /api/v2!weburilookup` | [Live Browser](https://api.smugmug.com/api/v2!weburilookup?WebUri=https%3A%2F%2Fcmac.smugmug.com%2FSmugMug) |
| `node.get` | `GET /api/v2/node/{nodeId}` | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.children` | `GET /api/v2/node/{nodeId}!children` | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.create` | `POST /api/v2/node/{nodeId}!children` | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.update` | `PATCH /api/v2/node/{nodeId}` | [Node / concepts](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.delete` | `DELETE /api/v2/node/{nodeId}` | [Node / concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `node.parent` | `GET /api/v2/node/{nodeId}!parent` | [Live Browser](https://api.smugmug.com/api/v2/node/XWx8t!parent?_verbosity=3) |
| `node.parents` | `GET /api/v2/node/{nodeId}!parents` | [Live Browser](https://api.smugmug.com/api/v2/node/XWx8t!parents?_verbosity=3) |
| `node.cover` | `GET /api/v2/node/{nodeId}!cover` | [Live Browser](https://api.smugmug.com/api/v2/node/XWx8t!cover?_verbosity=3) |
| `node.highlight` | `GET /api/v2/highlight/node/{nodeId}` | [Live Browser](https://api.smugmug.com/api/v2/highlight/node/XWx8t?_verbosity=3) |
| `node.pricelist` | `GET /api/v2/node/{nodeId}!pricelist` | [Live Browser](https://api.smugmug.com/api/v2/node/XWx8t!pricelist?_verbosity=3) |
| `folder.get` | `GET /api/v2/folder/user/{nickname}/{folderPath}` | [Folder](https://api.smugmug.com/api/v2/doc/reference/folder.html) |
| `folder.byId` | `GET /api/v2/folder/id/{folderId}` | [Live Browser](https://api.smugmug.com/api/v2/folder/id/zx4Fx?_verbosity=3) |
| `folder.folders` | `GET /api/v2/folder/user/{nickname}/{folderPath}!folders` | [Folder](https://api.smugmug.com/api/v2/doc/reference/folder.html) |
| `folder.albums` | `GET /api/v2/folder/user/{nickname}/{folderPath}!albums` | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `folder.pages` | `GET /api/v2/folder/user/{nickname}/{folderPath}!pages` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!pages?_verbosity=3) |
| `folder.list` | `GET /api/v2/folder/user/{nickname}!folderlist` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!folderlist?_verbosity=3) |
| `folder.albumList` | `GET /api/v2/folder/user/{nickname}!albumlist` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!albumlist?_verbosity=3) |
| `folder.search` | `GET /api/v2/folder/user/{nickname}/{folderPath}!search` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!search?_verbosity=3) |
| `folder.parent` | `GET /api/v2/folder/user/{nickname}/{folderPath}!parent` | [Folder](https://api.smugmug.com/api/v2/doc/reference/folder.html) |
| `folder.parents` | `GET /api/v2/folder/user/{nickname}/{folderPath}!parents` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!parents?_verbosity=3) |
| `folder.size` | `GET /api/v2/folder/user/{nickname}/{folderPath}!size` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!size?_verbosity=3) |
| `folder.highlight` | `GET /api/v2/folder/user/{nickname}/{folderPath}!highlightimage` | [Live Browser](https://api.smugmug.com/api/v2/folder/user/cmac!highlightimage?_verbosity=3); legacy alias |
| `folder.create` | `POST /api/v2/folder/user/{nickname}/{folderPath}!folders` | [Folder](https://api.smugmug.com/api/v2/doc/reference/folder.html) |
| `folder.createAlbum` | `POST /api/v2/folder/user/{nickname}/{folderPath}!albums` | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `folder.update` | `PATCH /api/v2/folder/user/{nickname}/{folderPath}` | [Folder](https://api.smugmug.com/api/v2/doc/reference/folder.html) |
| `folder.delete` | `DELETE /api/v2/folder/user/{nickname}/{folderPath}` | [Folder / concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `album.get` | `GET /api/v2/album/{albumKey}` | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `album.images` | `GET /api/v2/album/{albumKey}!images` | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `album.geoMedia` | `GET /api/v2/album/{albumKey}!geomedia` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!geomedia?_verbosity=3) |
| `album.popularMedia` | `GET /api/v2/album/{albumKey}!popularmedia` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!popularmedia?_verbosity=3) |
| `album.highlightImage` | `GET /api/v2/album/{albumKey}!highlightimage` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!highlightimage?_verbosity=3) |
| `album.shareUris` | `GET /api/v2/album/{albumKey}!shareuris` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!shareuris?_verbosity=3) |
| `album.update` | `PATCH /api/v2/album/{albumKey}` | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `album.delete` | `DELETE /api/v2/album/{albumKey}` | [Album / concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `album.prices` | `GET /api/v2/album/{albumKey}!prices` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!prices?_verbosity=3) |
| `album.priceExclusions` | `GET /api/v2/album/{albumKey}!pricelistexclusions` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!pricelistexclusions?_verbosity=3) |
| `album.downloads` | `GET /api/v2/album/{albumKey}!download` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!download?_verbosity=3) |
| `album.requestDownload` | `POST /api/v2/album/{albumKey}!download` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!download?_verbosity=3) |
| `album.cancelDownloads` | `DELETE /api/v2/album/{albumKey}!download` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX!download?_verbosity=3) |
| `albumImage.get` | `GET /api/v2/album/{albumKey}/image/{imageKey}` | [AlbumImage](https://api.smugmug.com/api/v2/doc/reference/album-image.html) |
| `albumImage.update` | `PATCH /api/v2/album/{albumKey}/image/{imageKey}` | [AlbumImage](https://api.smugmug.com/api/v2/doc/reference/album-image.html) |
| `albumImage.delete` | `DELETE /api/v2/album/{albumKey}/image/{imageKey}` | [AlbumImage / concepts](https://api.smugmug.com/api/v2/doc/reference/album-image.html) |
| `albumImage.metadata` | `GET /api/v2/album/{albumKey}/image/{imageKey}!metadata` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX/image/jPPKD2c-1!metadata?_verbosity=3) |
| `albumImage.shareUris` | `GET /api/v2/album/{albumKey}/image/{imageKey}!shareuris` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX/image/jPPKD2c-1!shareuris?_verbosity=3) |
| `albumImage.download` | `GET /api/v2/album/{albumKey}/image/{imageKey}!download` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX/image/jPPKD2c-1!download?_verbosity=3) |
| `albumImage.priceExclusions` | `GET /api/v2/album/{albumKey}/image/{imageKey}!pricelistexclusions` | [Live Browser](https://api.smugmug.com/api/v2/album/SJT3DX/image/jPPKD2c-1!pricelistexclusions?_verbosity=3) |
| `image.get` | `GET /api/v2/image/{imageKey}` | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.metadata` | `GET /api/v2/image/{imageKey}!metadata` | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.sizes` | `GET /api/v2/image/{imageKey}!sizes` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!sizes?_verbosity=3) |
| `image.sizeDetails` | `GET /api/v2/image/{imageKey}!sizedetails` | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.largest` | `GET /api/v2/image/{imageKey}!largestimage` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!largestimage?_verbosity=3) |
| `image.pointOfInterest` | `GET /api/v2/image/{imageKey}!pointofinterest` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!pointofinterest?_verbosity=3) |
| `image.pointOfInterestCrops` | `GET /api/v2/image/{imageKey}!poicrops` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!poicrops?_verbosity=3) |
| `image.regions` | `GET /api/v2/image/{imageKey}!regions` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!regions?_verbosity=3) |
| `image.update` | `PATCH /api/v2/image/{imageKey}` | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.delete` | `DELETE /api/v2/image/{imageKey}` | [Image / concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `image.prices` | `GET /api/v2/image/{imageKey}!prices` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!prices?_verbosity=3) |
| `image.priceExclusions` | `GET /api/v2/image/{imageKey}!pricelistexclusions` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!pricelistexclusions?_verbosity=3) |
| `image.rotate` | `POST /api/v2/image!rotate` | [Live Browser](https://api.smugmug.com/api/v2/image!rotate?_verbosity=3&_method=OPTIONS) |
| `image.crop` | `POST /api/v2/image!crop` | [Live Browser](https://api.smugmug.com/api/v2/image!crop?_verbosity=3&_method=OPTIONS) |
| `image.color` | `POST /api/v2/image!color` | [Live Browser](https://api.smugmug.com/api/v2/image!color?_verbosity=3&_method=OPTIONS) |
| `image.watermark` | `POST /api/v2/image!watermark` | [Live Browser](https://api.smugmug.com/api/v2/image!watermark?_verbosity=3&_method=OPTIONS) |
| `image.removeWatermark` | `DELETE /api/v2/image!watermark` | [Live Browser](https://api.smugmug.com/api/v2/image!watermark?_verbosity=3&_method=OPTIONS) |
| `image.addKeywords` | `POST /api/v2/image!addkeywords` | [Live Browser](https://api.smugmug.com/api/v2/image!addkeywords?_verbosity=3&_method=OPTIONS) |
| `image.removeKeywords` | `POST /api/v2/image!removekeywords` | [Live Browser](https://api.smugmug.com/api/v2/image!removekeywords?_verbosity=3&_method=OPTIONS) |
| `image.upload` | `POST https://upload.smugmug.com/` | [Uploader](https://api.smugmug.com/api/v2/doc/reference/upload.html) |
| `profile.get` | `GET /api/v2/user/{nickname}!profile` | [UserProfile](https://api.smugmug.com/api/v2/doc/reference/user-profile.html) |
| `profile.update` | `PATCH /api/v2/user/{nickname}!profile` | [UserProfile](https://api.smugmug.com/api/v2/doc/reference/user-profile.html) |
| `comment.get` | `GET /api/v2/comment/{commentId}` | [Live Browser](https://api.smugmug.com/api/v2/comment/13193159?_verbosity=3) |
| `comment.delete` | `DELETE /api/v2/comment/{commentId}` | [Live Browser](https://api.smugmug.com/api/v2/comment/13193159?_verbosity=3) |
| `comment.lookupType` | `GET /api/v2/comment!lookuptype` | [Live Browser](https://api.smugmug.com/api/v2/comment!lookuptype?_verbosity=3) |
| `comment.list` | `GET /api/v2/{album,image,node}/{id}!comments` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!comments?_verbosity=3) |
| `comment.create` | `POST /api/v2/{album,image,node}/{id}!comments` | [Live Browser](https://api.smugmug.com/api/v2/image/jPPKD2c-1!comments?_verbosity=3) |
| `download.get` | `GET /api/v2/download/{downloadId}` | [DownloadBase / Live Browser](https://api.smugmug.com/api/v2/download?_verbosity=3) |
| `task.get` | `GET /api/v2/task/{taskId}` | [TaskBase / Live Browser](https://api.smugmug.com/api/v2/task?_verbosity=3) |
| `catalogSku.get` | `GET /api/v2/catalog/sku/{skuId}` | [Live Browser](https://api.smugmug.com/api/v2/catalog/sku/2535290?_verbosity=3) |
| `catalogSku.price` | `GET /api/v2/catalog/sku/{skuId}!price` | [Live Browser](https://api.smugmug.com/api/v2/catalog/sku/2535290!price?_verbosity=3) |
| `template.get` | `GET /api/v2/template/{templateId}` | [Live Browser](https://api.smugmug.com/api/v2/template/3?_verbosity=3) |
| `template.list` | `GET /api/v2/template!templates` | [Live Browser](https://api.smugmug.com/api/v2/template!templates?_verbosity=3) |
| `guide.get` | `GET /api/v2/guide/{guideId}` | [GuideBase / Live Browser](https://api.smugmug.com/api/v2/guide?_verbosity=3) |
| `albumTemplate.get` | `GET /api/v2/albumtemplate/{albumTemplateId}` | [AlbumTemplateBase / Live Browser](https://api.smugmug.com/api/v2/albumtemplate?_verbosity=3) |
| `watermark.get` | `GET /api/v2/watermark/{watermarkId}` | [WatermarkBase / Live Browser](https://api.smugmug.com/api/v2/watermark?_verbosity=3) |
| `watermark.create` | `POST /api/v2/watermark` | [Live Browser](https://api.smugmug.com/api/v2/watermark?_verbosity=3) |
| `printmark.get` | `GET /api/v2/printmark/{printmarkId}` | [PrintmarkBase / Live Browser](https://api.smugmug.com/api/v2/printmark?_verbosity=3) |
| `printmark.create` | `POST /api/v2/printmark` | [Live Browser](https://api.smugmug.com/api/v2/printmark?_verbosity=3) |
| `status.get` | `GET /api/v2/status` | [Live Browser](https://api.smugmug.com/api/v2/status?_verbosity=3) |
| `status.image` | `GET /api/v2/status/image` | [Live Browser](https://api.smugmug.com/api/v2/status/image?_verbosity=3) |
| `status.colorTask` | `GET /api/v2/status/image/color/{taskId}` | [Live Browser](https://api.smugmug.com/api/v2/status/image/color?_verbosity=3) |
| `status.cropTask` | `GET /api/v2/status/image/crop/{taskId}` | [Live Browser](https://api.smugmug.com/api/v2/status/image/crop?_verbosity=3) |
| `status.rotateTask` | `GET /api/v2/status/image/rotate/{taskId}` | [Live Browser](https://api.smugmug.com/api/v2/status/image/rotate?_verbosity=3) |
| `status.watermarkTask` | `GET /api/v2/status/image/watermark/{taskId}` | [Live Browser](https://api.smugmug.com/api/v2/status/image/watermark?_verbosity=3) |
| `cart.get` | `GET /api/v2/cart` | [Live Browser](https://api.smugmug.com/api/v2/cart?_verbosity=3) |
| `cart.items` | `GET /api/v2/cart!items` | [Live Browser](https://api.smugmug.com/api/v2/cart!items?_verbosity=3) |
| `cart.coupons` | `GET /api/v2/cart!coupons` | [Live Browser](https://api.smugmug.com/api/v2/cart!coupons?_verbosity=3) |
| `cart.users` | `GET /api/v2/cart!users` | [Live Browser](https://api.smugmug.com/api/v2/cart!users?_verbosity=3) |
| `cart.changeCurrency` | `POST /api/v2/cart!changecurrency` | [Live Browser](https://api.smugmug.com/api/v2/cart!changecurrency?_verbosity=3) |
| `cart.empty` | `POST /api/v2/cart!empty` | [Live Browser](https://api.smugmug.com/api/v2/cart!empty?_verbosity=3) |

List inputs accept SmugMug's 1-based `count` and `start` parameters. The API returns pagination links in `Response.Pages`; use its `NextPage` URI and preserve `count` when fetching subsequent pages. SmugMug documents per-user/per-application authenticated rate limits and provides `Retry-After`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` headers. The shared Corsair transport owns 429 retry handling.

The API's resource payloads are intentionally represented as JSON records: SmugMug is self-describing, expands `Uris` by resource/permission, and varies fields by response level. The stable envelope (`Response`, `Code`, `Message`) is strictly validated; resource data is validated as JSON without dropping fields that the account's response may include.

## Scope and exclusions

- Webhooks are not exposed, per the integration request.
- Legacy `folder` routes are implemented for the older accounts that have not migrated to New SmugMug. The Folder reference recommends Node for migrated accounts; that is an alternative, not a deprecation of Folder for unmigrated accounts.
- `POST /api/v2/user` account registration is excluded because it creates an account and requires CAPTCHA and password data.
- OAuth request-token, authorization, and access-token endpoints are setup steps rather than SmugMug data operations. Corsair does not currently have an OAuth 1.0a connect lifecycle, so users provision the four OAuth values separately.
- The following exact routes remain excluded after the Live API Browser audit:
  - `GET /api/v2/user!search?q=...`: the documented-looking route returned HTTP 404 in the Live Browser for `q=cm`; no working request contract was verified. Scoped album/node/image search is implemented instead.
  - `GET /api/v2/user/{nickname}!imagesearch`: the Live Browser marks this route deprecated and directs callers to `/api/v2/image!search` with `Scope`.
  - `GET /api/v2/user/{nickname}!featuredalbums`: the Live Browser marks this route deprecated.
  - `POST /api/v2/folder/user/{nickname}/{folderPath}!pages`: the Live Browser lists POST/Add, but exposes no POST parameter contract. Page creation is therefore not assigned guessed fields; the compatible GET pages-in-folder operation is implemented.
  - `POST /api/v2/image/{imageKey}!regions`: Live Browser lists POST but exposes no POST parameter contract; only the documented GET list operation is implemented.
  - `POST` and `DELETE /api/v2/node/{nodeId}!pricelist`: Live Browser lists these methods but only exposes `Parameters.GET`; no request fields for setting/removing a pricelist are verifiable, so only GET is implemented.
  - `POST /api/v2/catalog/sku/{skuId}!buy`: the Browser exposes quantity/crop fields for a purchase action. Actual buying/checkout remains outside this plugin's safe, non-billable scope; catalog lookup and price calculation are implemented.
  - `PUT /api/v2/album/{albumKey}!download`: the Live Browser marks PUT deprecated and explicitly says to use POST instead.
  - `GET /api/v2/cart!applycoupon`, `GET /api/v2/cart!shipments`, `GET /api/v2/cart!billingaddress`, and `GET /api/v2/cart!shippingaddress`: each exact route returned HTTP 404 in the Live Browser. They are not inferred from undocumented billing or address concepts.
  - `PATCH`/`DELETE /api/v2/watermark/{watermarkId}` and `/api/v2/printmark/{printmarkId}`: the base Browser resources expose GET and POST-create; arbitrary object IDs return 404, so no existing-object mutation fields could be inspected. GET-by-ID and create are implemented, but no unverified mutation is exposed.
  - `GET /api/v2/theme!themes`: the Live Browser labels the Theme endpoint deprecated and says it is no longer used.
  - Raw media bytes at URLs returned by `ImageSizeDetails` or the AlbumImage download-link route: the documented Image API returns URL/dimension metadata, while binary transfer is not supported by this plugin's JSON API transport. The plugin returns the documented metadata/download-link response and does not fetch media bytes.
  - `GET /api/v2!authuser` and `/api/v2!siteuser` are present from the static User reference but returned 404 in the unauthenticated Live Browser. The operations are exposed using the documented OAuth-session paths; live response behavior remains unverified without provisioned SmugMug credentials.
- The API's resource payloads are intentionally represented as JSON records: SmugMug is self-describing, expands `Uris` by resource/permission, and varies fields by response level. The stable envelope (`Response`, `Code`, `Message`) is strictly validated; resource data is validated as JSON without dropping fields that the account's response may include.
- The upload endpoint accepts base64 data through Corsair's JSON endpoint interface. Its maximum payload is constrained to the documented photo upload limit; larger video uploads that exceed the plugin request bound are not supported.
- List inputs use SmugMug's 1-based `count` and `start` pagination where that endpoint accepts them. Async keyword mutations can return a `/api/v2/task/{taskId}` resource, which is polled with `task.get`. Per-user/per-application rate limits and `Retry-After`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` are preserved by the shared Corsair transport.

## References

- [SmugMug API reference](https://api.smugmug.com/api/v2/doc/reference/index.html)
- [OAuth 1.0a authorization](https://api.smugmug.com/api/v2/doc/tutorial/authorization.html)
- [API concepts and HTTP methods](https://api.smugmug.com/api/v2/doc/pages/concepts.html)
- [Pagination](https://api.smugmug.com/api/v2/doc/tutorial/paging.html)
- [Rate limits](https://api.smugmug.com/api/v2/doc/advanced/rate-limits.html)

## License

Apache-2.0
