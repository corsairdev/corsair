# @corsair-dev/gettyimages

Search Getty Images media and manage collections, boards, and downloads.

## Install

```bash
pnpm add @corsair-dev/gettyimages
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `artists.listImages` | `gettyimages.api.artists.listImages` | `read` | Search for images by artist name. |
| `artists.listVideos` | `gettyimages.api.artists.listVideos` | `read` | Search for videos by artist name. |
| `boardAssetComments.create` | `gettyimages.api.boardAssetComments.create` | `destructive` | Post a comment visible to board collaborators. |
| `boardAssetComments.delete` | `gettyimages.api.boardAssetComments.delete` | `destructive` | Delete an existing comment from the board. |
| `boardAssets.add` | `gettyimages.api.boardAssets.add` | `write` | Add a single asset to a board. |
| `boardAssets.addMany` | `gettyimages.api.boardAssets.addMany` | `write` | Add one or more assets to a board. |
| `boardAssets.remove` | `gettyimages.api.boardAssets.remove` | `destructive` | Remove a single asset from a board. |
| `boardAssets.removeMany` | `gettyimages.api.boardAssets.removeMany` | `destructive` | Remove the specified assets from a board. |
| `boardComments.create` | `gettyimages.api.boardComments.create` | `destructive` | Post a comment visible to board collaborators. |
| `boardComments.delete` | `gettyimages.api.boardComments.delete` | `destructive` | Delete an existing comment from the board. |
| `boardComments.list` | `gettyimages.api.boardComments.list` | `read` | List comments on the specified board. |
| `boards.create` | `gettyimages.api.boards.create` | `write` | Create a board to organize Getty Images assets. |
| `boards.delete` | `gettyimages.api.boards.delete` | `destructive` | Delete the board and remove its contents from the collaboration view. |
| `boards.get` | `gettyimages.api.boards.get` | `read` | Fetch one board with its assets and metadata. |
| `boards.list` | `gettyimages.api.boards.list` | `read` | List boards the Getty Images user participates in. |
| `boards.update` | `gettyimages.api.boards.update` | `write` | Update a board name and description. |
| `collections.list` | `gettyimages.api.collections.list` | `read` | List Getty Images collections available to the authenticated account. |
| `countries.list` | `gettyimages.api.countries.list` | `read` | List supported countries with ISO two-letter and three-letter codes. |
| `customers.getCurrent` | `gettyimages.api.customers.getCurrent` | `read` | Read account information for the authenticated customer. |
| `downloads.list` | `gettyimages.api.downloads.list` | `read` | List previously downloaded Getty Images assets for the current customer. |
| `events.get` | `gettyimages.api.events.get` | `read` | Read an editorial event and its metadata by ID. |
| `events.getMany` | `gettyimages.api.events.getMany` | `read` | Read metadata for multiple news, sports, or entertainment events. |
| `events.search` | `gettyimages.api.events.search` | `read` | Search Getty Images editorial events by phrase or event filters. |
| `generations.create` | `gettyimages.api.generations.create` | `destructive` | Start generating images from a prompt. Requires an AI Generation product and can consume paid generation quota. Poll generations.get. |
| `generations.get` | `gettyimages.api.generations.get` | `read` | Get a pending or completed image generation by request ID. |
| `generations.getHistory` | `gettyimages.api.generations.getHistory` | `read` | Get the recorded history of a single image generation. |
| `generations.listHistory` | `gettyimages.api.generations.listHistory` | `read` | Page through AI generation history for the authenticated account. |
| `generations.listSizes` | `gettyimages.api.generations.listSizes` | `read` | Read download size options for an image in a completed generation. |
| `images.download` | `gettyimages.api.images.download` | `destructive` | License and download a image using the authenticated account. This can consume a download or team credit. The plugin follows the download link internally up to 25 MiB. |
| `images.get` | `gettyimages.api.images.get` | `read` | Get detailed metadata for one Getty Images asset. |
| `images.getMany` | `gettyimages.api.images.getMany` | `read` | Get detailed metadata for several Getty Images images by asset ID. |
| `images.listDownloadHistory` | `gettyimages.api.images.listDownloadHistory` | `read` | List downloads for this asset by the authenticated customer. |
| `images.listSameSeries` | `gettyimages.api.images.listSameSeries` | `read` | List images from the same creative series. |
| `images.listSimilar` | `gettyimages.api.images.listSimilar` | `read` | List images similar to the selected asset. |
| `images.match` | `gettyimages.api.images.match` | `read` | Find the Getty Images asset matching an externally hosted image. |
| `images.search` | `gettyimages.api.images.search` | `read` | Search both creative and editorial image libraries. |
| `images.searchByImage` | `gettyimages.api.images.searchByImage` | `read` | Find creative images similar to an existing asset or a public image URL. |
| `images.searchCreative` | `gettyimages.api.images.searchCreative` | `read` | Search Getty Images creative images. Refine results with phrase, paging, and the endpoint’s filters. |
| `images.searchEditorial` | `gettyimages.api.images.searchEditorial` | `read` | Search Getty Images editorial images. Refine results with phrase, paging, and the endpoint’s filters. |
| `products.list` | `gettyimages.api.products.list` | `read` | List licensing products accessible to the authenticated user. |
| `purchasedAssets.list` | `gettyimages.api.purchasedAssets.list` | `read` | List previously purchased images and videos for the current user. |
| `videos.download` | `gettyimages.api.videos.download` | `destructive` | License and download a video using the authenticated account. This can consume a download or team credit. The plugin follows the download link internally up to 25 MiB. |
| `videos.get` | `gettyimages.api.videos.get` | `read` | Get detailed metadata for one Getty Images asset. |
| `videos.getMany` | `gettyimages.api.videos.getMany` | `read` | Get detailed metadata for several Getty Images videos by asset ID. |
| `videos.listDownloadHistory` | `gettyimages.api.videos.listDownloadHistory` | `read` | List downloads for this asset by the authenticated customer. |
| `videos.listSameSeries` | `gettyimages.api.videos.listSameSeries` | `read` | List videos from the same creative series. |
| `videos.listSimilar` | `gettyimages.api.videos.listSimilar` | `read` | List videos similar to the selected asset. |
| `videos.searchByImage` | `gettyimages.api.videos.searchByImage` | `read` | Find creative videos similar to an existing asset or a public image URL. |
| `videos.searchCreative` | `gettyimages.api.videos.searchCreative` | `read` | Search Getty Images creative videos. Refine results with phrase, paging, and the endpoint’s filters. |
| `videos.searchEditorial` | `gettyimages.api.videos.searchEditorial` | `read` | Search Getty Images editorial videos. Refine results with phrase, paging, and the endpoint’s filters. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gettyimages

## License

Apache-2.0
