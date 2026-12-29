# @corsair-dev/blackforestlabs

Submit FLUX image, editing and video jobs to Black Forest Labs, poll regional results, inspect credits and manage fine-tunes.

## Install

```bash
pnpm add @corsair-dev/blackforestlabs
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.credits` | `blackforestlabs.api.account.credits` | `read` | Get the user's credits |
| `finetunes.delete` | `blackforestlabs.api.finetunes.delete` | `destructive` | Delete Finetune |
| `finetunes.get` | `blackforestlabs.api.finetunes.get` | `read` | Finetune Details |
| `finetunes.list` | `blackforestlabs.api.finetunes.list` | `read` | My Finetunes |
| `generate.flux2Flex` | `blackforestlabs.api.generate.flux2Flex` | `destructive` | Generate or edit an image with FLUX.2 [flex] |
| `generate.flux2Klein4b` | `blackforestlabs.api.generate.flux2Klein4b` | `destructive` | Generate or edit an image with FLUX.2 [klein] 4B |
| `generate.flux2Klein9b` | `blackforestlabs.api.generate.flux2Klein9b` | `destructive` | Generate or edit an image with FLUX.2 [klein] 9B |
| `generate.flux2Klein9bPreview` | `blackforestlabs.api.generate.flux2Klein9bPreview` | `destructive` | Generate or edit an image with FLUX.2 [klein] 9B (preview) |
| `generate.flux2Max` | `blackforestlabs.api.generate.flux2Max` | `destructive` | Generate or edit an image with FLUX.2 [max] |
| `generate.flux2Pro` | `blackforestlabs.api.generate.flux2Pro` | `destructive` | Generate or edit an image with FLUX.2 [pro] |
| `generate.flux2ProPreview` | `blackforestlabs.api.generate.flux2ProPreview` | `destructive` | Generate or edit an image with FLUX.2 [pro] (preview) |
| `generate.flux31Image` | `blackforestlabs.api.generate.flux31Image` | `destructive` | Generate or edit an image with FLUX 3.1. |
| `generate.flux31Video` | `blackforestlabs.api.generate.flux31Video` | `destructive` | Generate a video with FLUX 3.1. |
| `generate.flux3Image` | `blackforestlabs.api.generate.flux3Image` | `destructive` | Generate an image with FLUX 3. |
| `generate.flux3ImageKlein` | `blackforestlabs.api.generate.flux3ImageKlein` | `destructive` | Generate an image with FLUX 3 Image Klein. |
| `generate.flux3Video` | `blackforestlabs.api.generate.flux3Video` | `destructive` | Generate a video with FLUX 3. |
| `generate.fluxDev` | `blackforestlabs.api.generate.fluxDev` | `destructive` | Generate an image with FLUX.1 [dev] |
| `generate.fluxKontextMax` | `blackforestlabs.api.generate.fluxKontextMax` | `destructive` | Edit or create an image with FLUX.1 Kontext [max] |
| `generate.fluxKontextPro` | `blackforestlabs.api.generate.fluxKontextPro` | `destructive` | Edit or create an image with FLUX.1 Kontext [pro] |
| `generate.fluxPro10Expand` | `blackforestlabs.api.generate.fluxPro10Expand` | `destructive` | Expand an image with FLUX.1 Expand [pro] by adding pixels on any side |
| `generate.fluxPro10Fill` | `blackforestlabs.api.generate.fluxPro10Fill` | `destructive` | Inpaint an image with FLUX.1 Fill [pro] using an input image and mask |
| `generate.fluxPro11` | `blackforestlabs.api.generate.fluxPro11` | `destructive` | Generate an image with FLUX1.1 [pro] |
| `generate.fluxPro11Ultra` | `blackforestlabs.api.generate.fluxPro11Ultra` | `destructive` | Generate an image with FLUX1.1 [pro] ultra mode |
| `generate.fluxPro11UltraFinetuned` | `blackforestlabs.api.generate.fluxPro11UltraFinetuned` | `destructive` | Generate an image with FLUX 1.1 [pro] finetune with ultra mode. |
| `jobs.getResult` | `blackforestlabs.api.jobs.getResult` | `read` | Poll a FLUX job using its returned regional URL |
| `tools.deblurV1` | `blackforestlabs.api.tools.deblurV1` | `destructive` | Remove blur from an image |
| `tools.eraseV1` | `blackforestlabs.api.tools.eraseV1` | `destructive` | Erase an object from an image |
| `tools.outpaintingV1` | `blackforestlabs.api.tools.outpaintingV1` | `destructive` | Outpaint or extend an image |
| `tools.videoEditV1` | `blackforestlabs.api.tools.videoEditV1` | `destructive` | Edit a video with FLUX 3. |
| `tools.videoUpscaleV1` | `blackforestlabs.api.tools.videoUpscaleV1` | `destructive` | Upscale a video with FLUX 3. |
| `tools.vtoV1` | `blackforestlabs.api.tools.vtoV1` | `destructive` | Virtual try-on |
| `tools.vtoV2` | `blackforestlabs.api.tools.vtoV2` | `destructive` | Virtual try-on (v2) |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/blackforestlabs

## License

Apache-2.0
