# @corsair-dev/leonardo

Generate Leonardo.Ai images and video, request signed uploads for datasets and media, run blueprints and retrieve results.

## Install

```bash
pnpm add @corsair-dev/leonardo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blueprintExecutions.get` | `leonardo.api.blueprintExecutions.get` | `read` | Get Blueprint Execution by ID |
| `blueprintExecutions.listGenerations` | `leonardo.api.blueprintExecutions.listGenerations` | `read` | Get Blueprint Execution Generations by Execution ID |
| `blueprintExecutions.run` | `leonardo.api.blueprintExecutions.run` | `destructive` | Execute a Blueprint |
| `blueprints.get` | `leonardo.api.blueprints.get` | `read` | Get Blueprint by ID |
| `blueprints.listVersions` | `leonardo.api.blueprints.listVersions` | `read` | Get Blueprint Versions by Blueprint ID |
| `datasets.create` | `leonardo.api.datasets.create` | `write` | Create a Dataset |
| `datasets.delete` | `leonardo.api.datasets.delete` | `destructive` | Delete a Single Dataset by ID |
| `datasets.get` | `leonardo.api.datasets.get` | `read` | Get a Single Dataset by ID |
| `elements.create` | `leonardo.api.elements.create` | `destructive` | Train a Custom Element |
| `elements.delete` | `leonardo.api.elements.delete` | `destructive` | Delete a Single Custom Element by ID |
| `elements.get` | `leonardo.api.elements.get` | `read` | Get a Single Custom Element by ID |
| `elements.getCustomElementsByUserId` | `leonardo.api.elements.getCustomElementsByUserId` | `read` | Get a list of Custom Elements by User ID |
| `elements.list` | `leonardo.api.elements.list` | `read` | List Elements |
| `generations.create` | `leonardo.api.generations.create` | `destructive` | Create a Generation of Images |
| `generations.delete` | `leonardo.api.generations.delete` | `destructive` | Delete a Single Generation |
| `generations.get` | `leonardo.api.generations.get` | `read` | Get a Single Generation |
| `generations.getByUserId` | `leonardo.api.generations.getByUserId` | `read` | Get generations by user ID |
| `generations.submit` | `leonardo.api.generations.submit` | `destructive` | Submit an asynchronous v2 generation |
| `generations.sync` | `leonardo.api.generations.sync` | `destructive` | Create Sync Generation |
| `generationsImageToVideo.create` | `leonardo.api.generationsImageToVideo.create` | `destructive` | Create a video generation from an image |
| `generationsTextToVideo.create` | `leonardo.api.generationsTextToVideo.create` | `destructive` | Create a video generation from a text prompt |
| `initImage.delete` | `leonardo.api.initImage.delete` | `destructive` | Delete init image |
| `initImage.get` | `leonardo.api.initImage.get` | `read` | Get single init image |
| `media.delete` | `leonardo.api.media.delete` | `destructive` | Delete uploaded media |
| `media.get` | `leonardo.api.media.get` | `read` | Get uploaded media |
| `models.create` | `leonardo.api.models.create` | `destructive` | Train a Custom Model |
| `models.delete` | `leonardo.api.models.delete` | `destructive` | Delete a Single Custom Model by ID |
| `models.get` | `leonardo.api.models.get` | `read` | Get a Single Custom Model by ID |
| `models.getCustomModelsByUserId` | `leonardo.api.models.getCustomModelsByUserId` | `read` | Get a list of Custom Models by User ID |
| `models.listAvailable` | `leonardo.api.models.listAvailable` | `read` | Get Available Models |
| `models.listPlatform` | `leonardo.api.models.listPlatform` | `read` | List Platform Models |
| `motionVariations.get` | `leonardo.api.motionVariations.get` | `read` | Get motion variation by ID |
| `prompt.improve` | `leonardo.api.prompt.improve` | `destructive` | Improve a Prompt |
| `prompt.randomize` | `leonardo.api.prompt.randomize` | `destructive` | Generate a Random prompt |
| `uploads.addGeneratedImageToDataset` | `leonardo.api.uploads.addGeneratedImageToDataset` | `write` | Upload a Single Generated Image to a Dataset |
| `uploads.prepareCanvasInitImage` | `leonardo.api.uploads.prepareCanvasInitImage` | `write` | Upload Canvas Editor init and mask image |
| `uploads.prepareDatasetImage` | `leonardo.api.uploads.prepareDatasetImage` | `write` | Upload dataset image |
| `uploads.prepareInitImage` | `leonardo.api.uploads.prepareInitImage` | `write` | Upload init image |
| `uploads.prepareMedia` | `leonardo.api.uploads.prepareMedia` | `write` | Upload media |
| `variations.generateLcm` | `leonardo.api.variations.generateLcm` | `destructive` | Create LCM Generation |
| `variations.get` | `leonardo.api.variations.get` | `read` | Get variation by ID |
| `variations.refine` | `leonardo.api.variations.refine` | `destructive` | Perform instant refine on a LCM image |
| `variations.removeBackground` | `leonardo.api.variations.removeBackground` | `destructive` | Create no background |
| `variations.unzoom` | `leonardo.api.variations.unzoom` | `destructive` | Create unzoom |
| `variations.upscale` | `leonardo.api.variations.upscale` | `destructive` | Create upscale |
| `variations.upscaleAlchemy` | `leonardo.api.variations.upscaleAlchemy` | `destructive` | Perform Alchemy Upscale on a LCM image |
| `variations.upscaleUniversal` | `leonardo.api.variations.upscaleUniversal` | `destructive` | Create using Universal Upscaler |

## Auth

API key from Leonardo.Ai → API Access.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leonardo

## License

Apache-2.0
