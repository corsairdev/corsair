# @corsair-dev/unsplash

Search Unsplash photos, curate collections, and track downloads.

## Install

```bash
pnpm add @corsair-dev/unsplash
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `collections.addPhoto` | `unsplash.api.collections.addPhoto` | `destructive` | Add a photo to an existing collection. This can make the photo appear in a public collection. Requires write_collections. |
| `collections.create` | `unsplash.api.collections.create` | `destructive` | Create a collection for the authenticated user. Set private to true to keep it private. Requires write_collections. |
| `collections.delete` | `unsplash.api.collections.delete` | `destructive` | Delete a collection belonging to the authenticated user. Requires write_collections. |
| `collections.get` | `unsplash.api.collections.get` | `read` | Get a collection by its ID. Use read_collections for private collections. |
| `collections.list` | `unsplash.api.collections.list` | `read` | Page through public collections. |
| `collections.listPhotos` | `unsplash.api.collections.listPhotos` | `read` | Page through the photos in a collection. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `collections.listRelated` | `unsplash.api.collections.listRelated` | `read` | Find collections related to the given collection. |
| `collections.removePhoto` | `unsplash.api.collections.removePhoto` | `destructive` | Remove a photo from a collection. Requires write_collections. |
| `collections.search` | `unsplash.api.collections.search` | `read` | Search public collections by keyword and page through the matches. |
| `collections.update` | `unsplash.api.collections.update` | `destructive` | Change a collection title, description, or visibility. Requires write_collections. |
| `photos.get` | `unsplash.api.photos.get` | `read` | Get one photo, including its hotlinking and download-tracking URLs. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `photos.getRandom` | `unsplash.api.photos.getRandom` | `read` | Get one random photo or an array of up to 30 photos by setting count. Filter by query, collections, topics, user, or orientation. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `photos.getStatistics` | `unsplash.api.photos.getStatistics` | `read` | Get the photo’s download and view statistics over the selected number of days. |
| `photos.list` | `unsplash.api.photos.list` | `read` | Page through photos in the Editorial feed. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `photos.search` | `unsplash.api.photos.search` | `read` | Search photos by keyword, orientation, color, and collection. Language filtering needs Unsplash beta access. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `photos.trackDownload` | `unsplash.api.photos.trackDownload` | `write` | Record a photo download or equivalent use. Pass the complete links.download_location from the selected photo, including its tracking query. Use the original photo.urls to display the image. |
| `photos.update` | `unsplash.api.photos.update` | `destructive` | Edit photo metadata, tags, location, or visibility on the authenticated user’s profile. Requires write_photos. |
| `profile.get` | `unsplash.api.profile.get` | `read` | Get the authenticated user profile, including private account metadata. Requires read_user. |
| `profile.update` | `unsplash.api.profile.update` | `destructive` | Edit the authenticated profile. Username and email can change the user’s login or public identity. Requires write_user. |
| `statistics.getMonthly` | `unsplash.api.statistics.getMonthly` | `read` | Read Unsplash platform activity for the last 30 days. |
| `statistics.getTotal` | `unsplash.api.statistics.getTotal` | `read` | Read cumulative public Unsplash activity. |
| `topics.get` | `unsplash.api.topics.get` | `read` | Get one topic by its ID or slug. |
| `topics.list` | `unsplash.api.topics.list` | `read` | Page through topics, optionally selecting particular IDs or slugs. |
| `topics.listPhotos` | `unsplash.api.topics.listPhotos` | `read` | Page through the photos assigned to a topic. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `users.get` | `unsplash.api.users.get` | `read` | Get a publicly visible photographer profile. |
| `users.getStatistics` | `unsplash.api.users.getStatistics` | `read` | Get aggregate downloads, views, and likes for a user’s photos. |
| `users.listCollections` | `unsplash.api.users.listCollections` | `read` | Page through collections created by a user. |
| `users.listPhotos` | `unsplash.api.users.listPhotos` | `read` | Page through photos uploaded by the user. Stats and sorting options are optional. Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload. |
| `users.search` | `unsplash.api.users.search` | `read` | Search public user profiles by keyword. |

## Auth

Public requests use an Unsplash Access Key by default. Use `unsplash({ authType: 'managed' })` to connect a user through Corsair Hub or `unsplash({ authType: 'oauth_2' })` for your own OAuth app.

With your own Unsplash app, also set `appName` to its name. Unsplash requires it as `utm_source` on the credit links.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/unsplash

## License

Apache-2.0
