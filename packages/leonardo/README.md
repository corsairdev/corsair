# @corsair-dev/leonardo

Generate Leonardo.Ai images and video, request signed uploads for datasets and media, run blueprints and retrieve results.

## Install

```bash
pnpm add @corsair-dev/leonardo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blueprintExecutions.executeBlueprint` | `leonardo.api.blueprintExecutions.executeBlueprint` | `destructive` | Execute a Blueprint |
| `blueprintExecutions.getBlueprintExecution` | `leonardo.api.blueprintExecutions.getBlueprintExecution` | `read` | Get Blueprint Execution by ID |
| `blueprintExecutions.getBlueprintExecutionGenerations` | `leonardo.api.blueprintExecutions.getBlueprintExecutionGenerations` | `read` | Get Blueprint Execution Generations by Execution ID |
| `blueprints.getBlueprintById` | `leonardo.api.blueprints.getBlueprintById` | `read` | Get Blueprint by ID |
| `blueprints.getBlueprintVersionsByBlueprintId` | `leonardo.api.blueprints.getBlueprintVersionsByBlueprintId` | `read` | Get Blueprint Versions by Blueprint ID |
| `datasets.createDataset` | `leonardo.api.datasets.createDataset` | `write` | Create a Dataset |
| `datasets.deleteDatasetById` | `leonardo.api.datasets.deleteDatasetById` | `destructive` | Delete a Single Dataset by ID |
| `datasets.getDatasetById` | `leonardo.api.datasets.getDatasetById` | `read` | Get a Single Dataset by ID |
| `elements.createElement` | `leonardo.api.elements.createElement` | `destructive` | Train a Custom Element |
| `elements.deleteElementById` | `leonardo.api.elements.deleteElementById` | `destructive` | Delete a Single Custom Element by ID |
| `elements.getCustomElementsByUserId` | `leonardo.api.elements.getCustomElementsByUserId` | `read` | Get a list of Custom Elements by User ID |
| `elements.getElementById` | `leonardo.api.elements.getElementById` | `read` | Get a Single Custom Element by ID |
| `elements.listElements` | `leonardo.api.elements.listElements` | `read` | List Elements |
| `generations.create` | `leonardo.api.generations.create` | `destructive` | Create a Generation of Images |
| `generations.deleteGenerationById` | `leonardo.api.generations.deleteGenerationById` | `destructive` | Delete a Single Generation |
| `generations.get` | `leonardo.api.generations.get` | `read` | Get a Single Generation |
| `generations.getGenerationsByUserId` | `leonardo.api.generations.getGenerationsByUserId` | `read` | Get generations by user ID |
| `generations.submit` | `leonardo.api.generations.submit` | `destructive` | Submit an asynchronous v2 generation |
| `generations.sync` | `leonardo.api.generations.sync` | `destructive` | Create Sync Generation |
| `generationsImageToVideo.createImageToVideoGeneration` | `leonardo.api.generationsImageToVideo.createImageToVideoGeneration` | `destructive` | Create a video generation from an image |
| `generationsTextToVideo.createTextToVideoGeneration` | `leonardo.api.generationsTextToVideo.createTextToVideoGeneration` | `destructive` | Create a video generation from a text prompt |
| `initImage.deleteInitImageById` | `leonardo.api.initImage.deleteInitImageById` | `destructive` | Delete init image |
| `initImage.getInitImageById` | `leonardo.api.initImage.getInitImageById` | `read` | Get single init image |
| `media.deleteUploadedMediaById` | `leonardo.api.media.deleteUploadedMediaById` | `destructive` | Delete uploaded media |
| `media.getUploadedMediaById` | `leonardo.api.media.getUploadedMediaById` | `read` | Get uploaded media |
| `models.available` | `leonardo.api.models.available` | `read` | Get Available Models |
| `models.createModel` | `leonardo.api.models.createModel` | `destructive` | Train a Custom Model |
| `models.deleteModelById` | `leonardo.api.models.deleteModelById` | `destructive` | Delete a Single Custom Model by ID |
| `models.getCustomModelsByUserId` | `leonardo.api.models.getCustomModelsByUserId` | `read` | Get a list of Custom Models by User ID |
| `models.getModelById` | `leonardo.api.models.getModelById` | `read` | Get a Single Custom Model by ID |
| `models.platform` | `leonardo.api.models.platform` | `read` | List Platform Models |
| `motionVariations.getMotionVariationById` | `leonardo.api.motionVariations.getMotionVariationById` | `read` | Get motion variation by ID |
| `prompt.promptImprove` | `leonardo.api.prompt.promptImprove` | `destructive` | Improve a Prompt |
| `prompt.promptRandom` | `leonardo.api.prompt.promptRandom` | `destructive` | Generate a Random prompt |
| `uploads.uploadCanvasInitImage` | `leonardo.api.uploads.uploadCanvasInitImage` | `write` | Upload Canvas Editor init and mask image |
| `uploads.uploadDatasetImage` | `leonardo.api.uploads.uploadDatasetImage` | `write` | Upload dataset image |
| `uploads.uploadDatasetImageFromGen` | `leonardo.api.uploads.uploadDatasetImageFromGen` | `write` | Upload a Single Generated Image to a Dataset |
| `uploads.uploadInitImage` | `leonardo.api.uploads.uploadInitImage` | `write` | Upload init image |
| `uploads.uploadMedia` | `leonardo.api.uploads.uploadMedia` | `write` | Upload media |
| `variations.createLCMGeneration` | `leonardo.api.variations.createLCMGeneration` | `destructive` | Create LCM Generation |
| `variations.createUniversalUpscalerJob` | `leonardo.api.variations.createUniversalUpscalerJob` | `destructive` | Create using Universal Upscaler |
| `variations.createVariationNoBG` | `leonardo.api.variations.createVariationNoBG` | `destructive` | Create no background |
| `variations.createVariationUnzoom` | `leonardo.api.variations.createVariationUnzoom` | `destructive` | Create unzoom |
| `variations.createVariationUpscale` | `leonardo.api.variations.createVariationUpscale` | `destructive` | Create upscale |
| `variations.getVariationById` | `leonardo.api.variations.getVariationById` | `read` | Get variation by ID |
| `variations.performAlchemyUpscaleLCM` | `leonardo.api.variations.performAlchemyUpscaleLCM` | `destructive` | Perform Alchemy Upscale on a LCM image |
| `variations.performInstantRefine` | `leonardo.api.variations.performInstantRefine` | `destructive` | Perform instant refine on a LCM image |

## Auth

API key from Leonardo.Ai → API Access.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leonardo

## License

Apache-2.0
