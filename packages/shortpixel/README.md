# @corsair-dev/shortpixel

ShortPixel plugin for Corsair: image optimization, Adaptive Images CDN and CDN domain management.

## Install

```bash
pnpm add @corsair-dev/shortpixel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.status` | `shortpixel.api.account.status` | `read` | Read the API key's credits: monthly and one-time quota, calls used, captions quota, plan. Pass siteUrl to also check that ShortPixel can reach that site. |
| `domains.add` | `shortpixel.api.domains.add` | `write` | Add a domain to the ShortPixel CDN and associate it with this key. Safe to repeat; a domain another account owns is refused. |
| `domains.purgeCdn` | `shortpixel.api.domains.purgeCdn` | `destructive` | Purge every file of a domain owned by this key from the CDN cache and from ShortPixel storage. example.com and www.example.com are purged separately. |
| `domains.purgeStorage` | `shortpixel.api.domains.purgeStorage` | `destructive` | Delete every file ShortPixel stores for a domain owned by this key. example.com and www.example.com are purged separately. |
| `domains.read` | `shortpixel.api.domains.read` | `read` | Read the CDN status of a domain: 2 OK, 1 credits almost used up, -1 used up, -2 used up a while ago, -3 unreachable, plus quota and whether an account owns it. Needs no key. |
| `domains.revoke` | `shortpixel.api.domains.revoke` | `destructive` | Remove this key's association with a CDN domain. Only the owner's key can do it. |
| `domains.set` | `shortpixel.api.domains.set` | `write` | Associate an existing CDN domain that has no owner with this key. Does not create the domain. |
| `domains.usage` | `shortpixel.api.domains.usage` | `read` | Read CDN traffic and credits used per day for a domain owned by this key, with the account's quotas. |
| `images.adaptive` | `shortpixel.api.images.adaptive` | `read` | Fetch an image through the Adaptive Images CDN with the given resize, crop, quality and format settings, and return it base64 with its size and type. Uses the domain's CDN traffic and credits. |
| `images.adaptiveUrl` | `shortpixel.api.images.adaptiveUrl` | `read` | Build an Adaptive Images CDN URL that resizes, crops, compresses and converts an image on the fly. Makes no request; the image domain must be associated with the account (domains.add). |
| `images.checkUpload` | `shortpixel.api.images.checkUpload` | `read` | Check uploaded files that were still processing, by the OriginalURL images.upload returned. Only checks the status; pass the same settings as the upload. |
| `images.cleanup` | `shortpixel.api.images.cleanup` | `destructive` | Drop optimized results for up to 100 image URLs from ShortPixel, so the next optimize of the same URL starts fresh. The download URLs stop working. |
| `images.optimize` | `shortpixel.api.images.optimize` | `destructive` | Optimize up to 100 public image or PDF URLs (Reducer API): lossy, glossy or lossless, resize or AI smart crop, AI upscale, AI background removal, WebP/AVIF conversion. Spends one credit per image that shrinks by more than 5%; each extra WebP/AVIF copy (convertto +webp/+avif) and the AI options (upscale, background removal) use more credits. Status.Code 1 means still processing: call again with the same URLs; 2 means done, with download URLs and sizes. |
| `images.optimizeSync` | `shortpixel.api.images.optimizeSync` | `destructive` | Optimize one public image URL and return the optimized file itself, base64 (reducer-sync). Same settings and credit cost as images.optimize. |
| `images.status` | `shortpixel.api.images.status` | `read` | Check whether ShortPixel has a result for an image URL sent to images.optimize (code 0 Not found when it has none). |
| `images.upload` | `shortpixel.api.images.upload` | `destructive` | Upload up to 10 image files (base64) and optimize them (Post-Reducer API). Same settings and credit cost as images.optimize. A file still processing (code 1) returns a temporary OriginalURL: poll it with images.checkUpload instead of uploading again. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/shortpixel

## License

Apache-2.0
