# @corsair-dev/ideogram

Generate and edit images, video, SVG and 3D assets, manage Ideogram datasets, and poll asynchronous jobs.

## Install

```bash
pnpm add @corsair-dev/ideogram
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.invoices` | `ideogram.api.account.invoices` | `read` | List invoices |
| `account.usage` | `ideogram.api.account.usage` | `read` | Get usage and spend |
| `design.layerizeIdeogram3` | `ideogram.api.design.layerizeIdeogram3` | `destructive` | Layerize text with Ideogram 3.0 |
| `generations.get` | `ideogram.api.generations.get` | `read` | Poll a generation |
| `image.describeIdeogram3` | `ideogram.api.image.describeIdeogram3` | `destructive` | Describe with Ideogram 3.0 |
| `image.describeIdeogram4` | `ideogram.api.image.describeIdeogram4` | `destructive` | Describe with Ideogram 4.0 |
| `image.generateAuto` | `ideogram.api.image.generateAuto` | `destructive` | Generate with automatic model selection |
| `image.generateGptImage2` | `ideogram.api.image.generateGptImage2` | `destructive` | Generate with GPT Image 2 |
| `image.generateGptImage25Flare` | `ideogram.api.image.generateGptImage25Flare` | `destructive` | Generate with GPT Image 2.5 Flare |
| `image.generateGptImage25Sunburst` | `ideogram.api.image.generateGptImage25Sunburst` | `destructive` | Generate with GPT Image 2.5 Sunburst |
| `image.generateGptImage26Flare` | `ideogram.api.image.generateGptImage26Flare` | `destructive` | Generate with GPT Image 2.6 Flare |
| `image.generateGptImage26Sunburst` | `ideogram.api.image.generateGptImage26Sunburst` | `destructive` | Generate with GPT Image 2.6 Sunburst |
| `image.generateIdeogram2` | `ideogram.api.image.generateIdeogram2` | `destructive` | Generate with Ideogram 2.0 |
| `image.generateIdeogram2a` | `ideogram.api.image.generateIdeogram2a` | `destructive` | Generate with Ideogram 2a |
| `image.generateIdeogram3` | `ideogram.api.image.generateIdeogram3` | `destructive` | Generate with Ideogram 3.0 |
| `image.generateIdeogram3Character` | `ideogram.api.image.generateIdeogram3Character` | `destructive` | Generate a consistent character with Ideogram 3.0 |
| `image.generateIdeogram3CustomModel` | `ideogram.api.image.generateIdeogram3CustomModel` | `destructive` | Generate with a custom Ideogram 3.0 model |
| `image.generateIdeogram3Transparent` | `ideogram.api.image.generateIdeogram3Transparent` | `destructive` | Generate transparent images with Ideogram 3.0 |
| `image.generateIdeogram4` | `ideogram.api.image.generateIdeogram4` | `destructive` | Generate with Ideogram 4.0 |
| `image.generateIdeogram45` | `ideogram.api.image.generateIdeogram45` | `destructive` | Generate with Ideogram 4.5 |
| `image.generateIdeogram46` | `ideogram.api.image.generateIdeogram46` | `destructive` | Generate with Ideogram 4.6 |
| `image.generateIdeogram4CustomModel` | `ideogram.api.image.generateIdeogram4CustomModel` | `destructive` | Generate with a custom Ideogram 4.0 model |
| `image.generateIdeogram4Transparent` | `ideogram.api.image.generateIdeogram4Transparent` | `destructive` | Generate transparent images with Ideogram 4.0 |
| `image.generateNanoBanana2` | `ideogram.api.image.generateNanoBanana2` | `destructive` | Generate with Nano Banana 2 |
| `image.generateNanoBanana21` | `ideogram.api.image.generateNanoBanana21` | `destructive` | Generate with Nano Banana 2.1 |
| `image.generateNanoBananaPro` | `ideogram.api.image.generateNanoBananaPro` | `destructive` | Generate with Nano Banana Pro |
| `image.generatePImageIdeogram` | `ideogram.api.image.generatePImageIdeogram` | `destructive` | Generate with P-Image Ideogram |
| `image.generateZImage` | `ideogram.api.image.generateZImage` | `destructive` | Generate with Z-Image |
| `image.inpaintIdeogram3` | `ideogram.api.image.inpaintIdeogram3` | `destructive` | Inpaint with Ideogram 3.0 |
| `image.inpaintIdeogram3Character` | `ideogram.api.image.inpaintIdeogram3Character` | `destructive` | Inpaint a consistent character with Ideogram 3.0 |
| `image.inpaintIdeogram3CustomModel` | `ideogram.api.image.inpaintIdeogram3CustomModel` | `destructive` | Inpaint with a custom Ideogram 3.0 model |
| `image.preciseEditAuto` | `ideogram.api.image.preciseEditAuto` | `destructive` | Precise edit, letting Ideogram pick the model |
| `image.preciseEditIdeogram45` | `ideogram.api.image.preciseEditIdeogram45` | `destructive` | Precise edit with Ideogram 4.5 |
| `image.preciseEditIdeogram46` | `ideogram.api.image.preciseEditIdeogram46` | `destructive` | Precise edit with Ideogram 4.6 |
| `image.reframeIdeogram3` | `ideogram.api.image.reframeIdeogram3` | `destructive` | Reframe with Ideogram 3.0 |
| `image.reframeNanoBanana2` | `ideogram.api.image.reframeNanoBanana2` | `destructive` | Reframe with Nano Banana 2 |
| `image.remixAuto` | `ideogram.api.image.remixAuto` | `destructive` | Remix with automatic model selection |
| `image.remixIdeogram2` | `ideogram.api.image.remixIdeogram2` | `destructive` | Remix with Ideogram 2.0 |
| `image.remixIdeogram2a` | `ideogram.api.image.remixIdeogram2a` | `destructive` | Remix with Ideogram 2a |
| `image.remixIdeogram3` | `ideogram.api.image.remixIdeogram3` | `destructive` | Remix with Ideogram 3.0 |
| `image.remixIdeogram3Character` | `ideogram.api.image.remixIdeogram3Character` | `destructive` | Remix a consistent character with Ideogram 3.0 |
| `image.remixIdeogram3CustomModel` | `ideogram.api.image.remixIdeogram3CustomModel` | `destructive` | Remix with a custom Ideogram 3.0 model |
| `image.remixIdeogram4` | `ideogram.api.image.remixIdeogram4` | `destructive` | Remix with Ideogram 4.0 |
| `image.remixIdeogram45` | `ideogram.api.image.remixIdeogram45` | `destructive` | Remix with Ideogram 4.5 |
| `image.remixIdeogram46` | `ideogram.api.image.remixIdeogram46` | `destructive` | Remix with Ideogram 4.6 |
| `image.removeBackgroundIdeogram1` | `ideogram.api.image.removeBackgroundIdeogram1` | `destructive` | Remove background |
| `image.removeObjectIdeogram1` | `ideogram.api.image.removeObjectIdeogram1` | `destructive` | Remove an object |
| `image.replaceBackgroundGptImage2` | `ideogram.api.image.replaceBackgroundGptImage2` | `destructive` | Replace background with GPT Image 2 |
| `image.replaceBackgroundIdeogram3` | `ideogram.api.image.replaceBackgroundIdeogram3` | `destructive` | Replace background with Ideogram 3.0 |
| `image.replaceBackgroundIdeogram45` | `ideogram.api.image.replaceBackgroundIdeogram45` | `destructive` | Replace background with Ideogram 4.5 |
| `image.upscaleAuto` | `ideogram.api.image.upscaleAuto` | `destructive` | Upscale with automatic model selection |
| `image.upscaleNanoBananaPro` | `ideogram.api.image.upscaleNanoBananaPro` | `destructive` | Upscale with Nano Banana Pro |
| `image.upscaleTopazBloom2` | `ideogram.api.image.upscaleTopazBloom2` | `destructive` | Upscale with Topaz Bloom 2 |
| `image.upscaleTopazRedefine` | `ideogram.api.image.upscaleTopazRedefine` | `destructive` | Upscale with Topaz Redefine |
| `image.upscaleTopazStandard2` | `ideogram.api.image.upscaleTopazStandard2` | `destructive` | Upscale with Topaz Standard V2 |
| `image.upscaleTopazTextRefine` | `ideogram.api.image.upscaleTopazTextRefine` | `destructive` | Upscale with Topaz Text Refine |
| `image.upscaleTopazWonder35` | `ideogram.api.image.upscaleTopazWonder35` | `destructive` | Upscale with Topaz Wonder 3.5 |
| `image.upscaleTopazWonder4` | `ideogram.api.image.upscaleTopazWonder4` | `destructive` | Upscale with Topaz Wonder 4 |
| `legacy.asyncAdResizer` | `ideogram.api.legacy.asyncAdResizer` | `destructive` | Advertisement Resizer (legacy) |
| `legacy.asyncTextToImagePImageIdeogram` | `ideogram.api.legacy.asyncTextToImagePImageIdeogram` | `destructive` | Generate with P-Image Ideogram asynchronously (legacy) |
| `legacy.edit` | `ideogram.api.legacy.edit` | `destructive` | Edit images with a prompt (legacy) |
| `legacy.generationsGenerationId` | `ideogram.api.legacy.generationsGenerationId` | `read` | Poll a generation |
| `legacy.getDatasets` | `ideogram.api.legacy.getDatasets` | `read` | List datasets |
| `legacy.getDatasetsDatasetId` | `ideogram.api.legacy.getDatasetsDatasetId` | `read` | Get a dataset |
| `legacy.getModelsModelId` | `ideogram.api.legacy.getModelsModelId` | `read` | Get model details |
| `legacy.ideogramV3Edit` | `ideogram.api.legacy.ideogramV3Edit` | `destructive` | Edit with Ideogram 3.0 (legacy) |
| `legacy.ideogramV3Generate` | `ideogram.api.legacy.ideogramV3Generate` | `destructive` | Generate with Ideogram 3.0 (legacy) |
| `legacy.ideogramV3GenerateTransparent` | `ideogram.api.legacy.ideogramV3GenerateTransparent` | `destructive` | Generate with Ideogram 3.0 (Transparent Background) (legacy) |
| `legacy.ideogramV3Inpaint` | `ideogram.api.legacy.ideogramV3Inpaint` | `destructive` | Inpaint with Ideogram 3.0 (legacy) |
| `legacy.ideogramV3LayerizeText` | `ideogram.api.legacy.ideogramV3LayerizeText` | `destructive` | Layerize Text (legacy) |
| `legacy.ideogramV3Reframe` | `ideogram.api.legacy.ideogramV3Reframe` | `destructive` | Reframe with Ideogram 3.0 (legacy) |
| `legacy.ideogramV3Remix` | `ideogram.api.legacy.ideogramV3Remix` | `destructive` | Remix with Ideogram 3.0 (legacy) |
| `legacy.ideogramV3ReplaceBackground` | `ideogram.api.legacy.ideogramV3ReplaceBackground` | `destructive` | Replace Background with Ideogram 3.0 (legacy) |
| `legacy.ideogramV3TrainModel` | `ideogram.api.legacy.ideogramV3TrainModel` | `destructive` | Train a custom Ideogram v3 model |
| `legacy.ideogramV4AsyncGenerate` | `ideogram.api.legacy.ideogramV4AsyncGenerate` | `destructive` | Generate with Ideogram 4.0 asynchronously (legacy) |
| `legacy.ideogramV4AsyncGenerateTransparent` | `ideogram.api.legacy.ideogramV4AsyncGenerateTransparent` | `destructive` | Generate with Ideogram 4.0 (Transparent Background) asynchronously (legacy) |
| `legacy.ideogramV4Describe` | `ideogram.api.legacy.ideogramV4Describe` | `destructive` | Describe with Ideogram 4.0 (legacy) |
| `legacy.ideogramV4Generate` | `ideogram.api.legacy.ideogramV4Generate` | `destructive` | Generate with Ideogram 4.0 (legacy) |
| `legacy.ideogramV4GenerateTransparent` | `ideogram.api.legacy.ideogramV4GenerateTransparent` | `destructive` | Generate with Ideogram 4.0 (Transparent Background) (legacy) |
| `legacy.ideogramV4MagicPrompt` | `ideogram.api.legacy.ideogramV4MagicPrompt` | `destructive` | Generate a Magic Prompt with Ideogram 4.0 |
| `legacy.ideogramV4Remix` | `ideogram.api.legacy.ideogramV4Remix` | `destructive` | Remix with Ideogram 4.0 (legacy) |
| `legacy.layerizeLogos` | `ideogram.api.legacy.layerizeLogos` | `destructive` | Detect and remove reference logos from an image |
| `legacy.postDatasets` | `ideogram.api.legacy.postDatasets` | `write` | Create a new dataset |
| `legacy.postDatasetsDatasetIdUploadAssets` | `ideogram.api.legacy.postDatasetsDatasetIdUploadAssets` | `write` | Upload assets to a dataset |
| `legacy.postDescribe` | `ideogram.api.legacy.postDescribe` | `destructive` | Describe (legacy) |
| `legacy.postEdit` | `ideogram.api.legacy.postEdit` | `destructive` | Edit (legacy) |
| `legacy.postGenerate` | `ideogram.api.legacy.postGenerate` | `destructive` | Generate (legacy) |
| `legacy.postReframe` | `ideogram.api.legacy.postReframe` | `destructive` | Reframe (legacy) |
| `legacy.postRemix` | `ideogram.api.legacy.postRemix` | `destructive` | Remix (legacy) |
| `legacy.postUpscale` | `ideogram.api.legacy.postUpscale` | `destructive` | Upscale (legacy) |
| `legacy.removeBackground` | `ideogram.api.legacy.removeBackground` | `destructive` | Remove Background (legacy) |
| `legacy.removeObject` | `ideogram.api.legacy.removeObject` | `destructive` | Remove Object (legacy) |
| `legacy.textToImagePImageIdeogram` | `ideogram.api.legacy.textToImagePImageIdeogram` | `destructive` | Generate with P-Image Ideogram (legacy) |
| `models.list` | `ideogram.api.models.list` | `read` | List models |
| `svg.generateGptImage26Flare` | `ideogram.api.svg.generateGptImage26Flare` | `destructive` | Generate SVG with GPT Image 2.6 Flare |
| `svg.generateGptImage26Sunburst` | `ideogram.api.svg.generateGptImage26Sunburst` | `destructive` | Generate SVG with GPT Image 2.6 Sunburst |
| `svg.generateIdeogramVector1` | `ideogram.api.svg.generateIdeogramVector1` | `destructive` | Generate SVG |
| `svg.vectorizeIdeogramVector1` | `ideogram.api.svg.vectorizeIdeogramVector1` | `destructive` | Vectorizer |
| `threeD.generateAuto` | `ideogram.api.threeD.generateAuto` | `destructive` | Generate a 3D model |
| `threeD.generateHunyuan3d31Pro` | `ideogram.api.threeD.generateHunyuan3d31Pro` | `destructive` | Generate a 3D model with Hunyuan 3D 3.1 Pro |
| `threeD.generateHunyuan3d31Rapid` | `ideogram.api.threeD.generateHunyuan3d31Rapid` | `destructive` | Generate a 3D model with Hunyuan 3D 3.1 Rapid |
| `threeD.generateMeshy75` | `ideogram.api.threeD.generateMeshy75` | `destructive` | Generate a 3D model with Meshy 7.5 |
| `threeD.generateSeed3d3` | `ideogram.api.threeD.generateSeed3d3` | `destructive` | Generate a 3D model with Seed3D 3.0 |
| `threeD.generateTripo31` | `ideogram.api.threeD.generateTripo31` | `destructive` | Generate a 3D model with Tripo 3.1 |
| `tool.adResizer` | `ideogram.api.tool.adResizer` | `destructive` | Ad Resizer |
| `tool.colorways` | `ideogram.api.tool.colorways` | `destructive` | Colorways |
| `tool.ghostMannequin` | `ideogram.api.tool.ghostMannequin` | `destructive` | Ghost Mannequin |
| `tool.materialSwap` | `ideogram.api.tool.materialSwap` | `destructive` | Material Swap |
| `video.generateAuto` | `ideogram.api.video.generateAuto` | `destructive` | Generate a video with automatic model selection |
| `video.generateGeminiOmniFlash12` | `ideogram.api.video.generateGeminiOmniFlash12` | `destructive` | Generate, edit, or extend a video with Gemini Omni Flash 1.2 |
| `video.generateHappyWan` | `ideogram.api.video.generateHappyWan` | `destructive` | Generate a video with Happy Wan |
| `video.generateKling3Standard` | `ideogram.api.video.generateKling3Standard` | `destructive` | Generate a video with Kling v3 Standard |
| `video.generateKling4` | `ideogram.api.video.generateKling4` | `destructive` | Generate a video with Kling 4.0 |
| `video.generateMinimaxH3` | `ideogram.api.video.generateMinimaxH3` | `destructive` | Generate a video with MiniMax H3 |
| `video.generatePVideo2Pro` | `ideogram.api.video.generatePVideo2Pro` | `destructive` | Generate a video with P-Video 2 Pro |
| `video.generateSeedance2` | `ideogram.api.video.generateSeedance2` | `destructive` | Generate a video with Seedance 2.0 |
| `video.generateSeedance25` | `ideogram.api.video.generateSeedance25` | `destructive` | Generate a video with Seedance 2.5 |
| `video.generateSeedance25Flash` | `ideogram.api.video.generateSeedance25Flash` | `destructive` | Generate, edit, or extend a video with Seedance 2.5 Flash |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ideogram

## License

Apache-2.0
