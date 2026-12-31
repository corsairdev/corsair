# @corsair-dev/martllm

Make pictures, videos, music and 3D models with MartLLM: list models and prices, price a request before it runs, cap it with max_cost, and receive signed job callbacks.

## Install

```bash
pnpm add @corsair-dev/martllm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `martllm.api.account.balance` | `read` | Read the prepaid balance: what new requests can use and what is held for running ones. |
| `images.edit` | `martllm.api.images.edit` | `destructive` | Edit a picture from words (an https link, a data: URI, base64 or a /v1/files id). Paid. |
| `images.generate` | `martllm.api.images.generate` | `destructive` | Make pictures from words. Paid: answers with the pictures, or with the job at once when callback_url is set. |
| `images.get` | `martllm.api.images.get` | `read` | Read a picture job started with callback_url. |
| `models.get` | `martllm.api.models.get` | `read` | Read one model: its price and, in parameters, the JSON Schema of the request it takes (lengths, sizes, shapes, source pictures). |
| `models.list` | `martllm.api.models.list` | `read` | List the models a request can go to now, with live prices (usd per unit, list_usd = the maker’s own price). |
| `models3d.cancel` | `martllm.api.models3d.cancel` | `destructive` | Ask to stop a 3D job. One the provider stops ends canceled and costs nothing. |
| `models3d.create` | `martllm.api.models3d.create` | `destructive` | Start a 3D model job from words, one or more pictures of an object, or a model to retexture, remesh, rig or convert. Paid when it succeeds. |
| `models3d.get` | `martllm.api.models3d.get` | `read` | Read a 3D job: status, cost and, once it succeeded, results[].url (GLB, glTF, OBJ, STL, USDZ, FBX, PLY or ZIP). Those links need the MartLLM key (Authorization: Bearer); without it they answer 401. |
| `music.cancel` | `martllm.api.music.cancel` | `destructive` | Ask to stop a music job. One the provider stops ends canceled and costs nothing. |
| `music.create` | `martllm.api.music.create` | `destructive` | Start a song job from words (lyrics, style and the model’s own settings in its parameters). Paid when it succeeds. |
| `music.get` | `martllm.api.music.get` | `read` | Read a music job: status, cost and, once it succeeded, results[].url. Those links need the MartLLM key (Authorization: Bearer); without it they answer 401. |
| `quotes.create` | `martllm.api.quotes.create` | `read` | Price a picture, video, music, speech or 3D request before it runs: send the same body the request will have. Nothing is made, held or charged; the quote_id holds the price 15 minutes. |
| `videos.cancel` | `martllm.api.videos.cancel` | `destructive` | Ask to stop a video job. A job the provider finishes anyway ends succeeded and is billed; one it stops ends canceled and costs nothing. |
| `videos.create` | `martllm.api.videos.create` | `destructive` | Start a video job (from words, a first frame, reference pictures, a video to change or a voice recording). Paid when it succeeds; a failed job costs nothing. |
| `videos.get` | `martllm.api.videos.get` | `read` | Read a video job: status, progress, cost and, once it succeeded, results[].url. Those links need the MartLLM key (Authorization: Bearer); without it they answer 401. |

## Auth

A MartLLM API key, sent as a Bearer token.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/martllm

## License

Apache-2.0
