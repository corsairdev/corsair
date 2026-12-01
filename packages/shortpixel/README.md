# @corsair-dev/shortpixel

ShortPixel plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/shortpixel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.status` | `shortpixel.api.account.status` | `read` | Get the ShortPixel API key status. Image URLs are not stored. |
| `domains.add` | `shortpixel.api.domains.add` | `write` | Associate a domain with the ShortPixel CDN key. |
| `domains.purge` | `shortpixel.api.domains.purge` | `destructive` | Purge stored ShortPixel files for a domain. |
| `domains.read` | `shortpixel.api.domains.read` | `read` | Read the CDN quota status for a domain. |
| `domains.revoke` | `shortpixel.api.domains.revoke` | `destructive` | Revoke the ShortPixel CDN association for a domain. |
| `domains.set` | `shortpixel.api.domains.set` | `write` | Associate the API key with an existing ShortPixel domain. |
| `domains.usage` | `shortpixel.api.domains.usage` | `read` | Read CDN usage for a domain. Image URLs are not stored. |
| `images.adaptive` | `shortpixel.api.images.adaptive` | `read` | Fetch an adaptive CDN image and discard the bytes. |
| `images.cleanup` | `shortpixel.api.images.cleanup` | `destructive` | Remove an image URL from the ShortPixel queue. |
| `images.optimize` | `shortpixel.api.images.optimize` | `write` | Optimize an image by URL. Download URLs are not stored. |
| `images.status` | `shortpixel.api.images.status` | `read` | Check the optimization status of an image URL. Download URLs are not stored. |
| `images.upload` | `shortpixel.api.images.upload` | `write` | Continue a ShortPixel upload optimization with a temporary file URL. File bytes are not uploaded or stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/shortpixel

## License

Apache-2.0
