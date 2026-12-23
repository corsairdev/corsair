# @corsair-dev/pixabay

Pixabay is a library of free stock photos, illustrations, vector graphics and videos. This plugin searches them, reads one by id and downloads the files, with the creator to credit.

## Install

```bash
pnpm add @corsair-dev/pixabay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `photos.download` | `pixabay.api.photos.download` | `read` | Download an image in the size you pick, up to 25 MB, with who to credit. If Pixabay refuses this server, the error gives the link to open in a browser. For images someone will use, not for copying in bulk |
| `photos.get` | `pixabay.api.photos.get` | `read` | Read one image by id, with its creator, its page and temporary links to each size |
| `photos.search` | `pixabay.api.photos.search` | `read` | Search free stock photos, illustrations and vector graphics by query, type, orientation, colour, category and language. Say the results are from Pixabay and credit the creator. The image links are temporary, so download an image to keep it |
| `videos.download` | `pixabay.api.videos.download` | `read` | Download a video file, the largest up to 25 MB unless you pick one, with who to credit. If Pixabay refuses this server, the error gives the link to open in a browser. For videos someone will use, not for copying in bulk |
| `videos.get` | `pixabay.api.videos.get` | `read` | Read one video by id, with its creator, its page and public links to each file |
| `videos.search` | `pixabay.api.videos.search` | `read` | Search free stock videos by query, type, category and language. Say the results are from Pixabay and credit the creator |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pixabay

## License

Apache-2.0
