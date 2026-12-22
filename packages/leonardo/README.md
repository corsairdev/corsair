# @corsair-dev/leonardo

Generate Leonardo.Ai images and video, request signed uploads for datasets and media, run blueprints and retrieve results.

## Install

```bash
pnpm add @corsair-dev/leonardo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `leonardo.api.account.get` | `read` | Look up your user ID, balances and token renewal date. |
| `blueprintExecutions.get` | `leonardo.api.blueprintExecutions.get` | `read` | Retrieves details of a specific Blueprint Execution by its akUUID. |
| `blueprintExecutions.listGenerations` | `leonardo.api.blueprintExecutions.listGenerations` | `read` | Retrieves paginated generations for a specific Blueprint Execution, including their statuses and any prompt moderation failure details. |
| `blueprintExecutions.run` | `leonardo.api.blueprintExecutions.run` | `destructive` | Execute a Blueprint Version with custom node inputs. |
| `blueprints.get` | `leonardo.api.blueprints.get` | `read` | Returns a single Blueprint by its akUUID. |
| `blueprints.list` | `leonardo.api.blueprints.list` | `read` | List the first page of available blueprints. |
| `blueprints.listVersions` | `leonardo.api.blueprints.listVersions` | `read` | Returns all versions of a Blueprint by its akUUID. |
| `datasets.create` | `leonardo.api.datasets.create` | `write` | Creates a new dataset. |
| `datasets.delete` | `leonardo.api.datasets.delete` | `destructive` | Deletes the specific dataset. |
| `datasets.get` | `leonardo.api.datasets.get` | `read` | Gets the specific dataset. |
| `elements.create` | `leonardo.api.elements.create` | `destructive` | Train a new custom element. |
| `elements.delete` | `leonardo.api.elements.delete` | `destructive` | Delete a custom element. |
| `elements.get` | `leonardo.api.elements.get` | `read` | Gets the specific custom element. |
| `elements.getCustomElementsByUserId` | `leonardo.api.elements.getCustomElementsByUserId` | `read` | Gets the list of custom elements belonging to the user. |
| `elements.list` | `leonardo.api.elements.list` | `read` | Get a list of public Elements available for use with generations. |
| `generations.create` | `leonardo.api.generations.create` | `destructive` | Generate images from a prompt and charge the account for the requested settings. |
| `generations.delete` | `leonardo.api.generations.delete` | `destructive` | Deletes a specific generation. |
| `generations.get` | `leonardo.api.generations.get` | `read` | Get the status and images for a generation. Use downloadIndex to download one image. |
| `generations.getByUserId` | `leonardo.api.generations.getByUserId` | `read` | Returns all generations by a specific user. |
| `generations.submit` | `leonardo.api.generations.submit` | `destructive` | Start a paid generation with an available model such as flux-dev or pixverse/pixverse-v7. Poll generations.get with the returned ID. |
| `generations.sync` | `leonardo.api.generations.sync` | `destructive` | Generate an image immediately and return its file or URL. This uses API credits. |
| `generationsImageToVideo.create` | `leonardo.api.generationsImageToVideo.create` | `destructive` | Generate a video using an uploaded or generated image. |
| `generationsTextToVideo.create` | `leonardo.api.generationsTextToVideo.create` | `destructive` | Generate a video using a text prompt. |
| `initImage.delete` | `leonardo.api.initImage.delete` | `destructive` | Deletes an init image. |
| `initImage.get` | `leonardo.api.initImage.get` | `read` | Return a single init image. |
| `media.delete` | `leonardo.api.media.delete` | `destructive` | Deletes an uploaded media record and removes the associated file from S3. |
| `media.get` | `leonardo.api.media.get` | `read` | Returns details of an uploaded media record. |
| `models.create` | `leonardo.api.models.create` | `destructive` | Train a new custom model. |
| `models.delete` | `leonardo.api.models.delete` | `destructive` | Delete a specific custom model. |
| `models.get` | `leonardo.api.models.get` | `read` | Gets the specific custom model. |
| `models.getCustomModelsByUserId` | `leonardo.api.models.getCustomModelsByUserId` | `read` | Gets the list of custom models belonging to the user. |
| `models.listAvailable` | `leonardo.api.models.listAvailable` | `read` | Fetch all production API available models with their parameter specifications. |
| `models.listPlatform` | `leonardo.api.models.listPlatform` | `read` | Get a list of public Platform Models available for use with generations. |
| `motionVariations.get` | `leonardo.api.motionVariations.get` | `read` | Get the motion variation by ID. |
| `pricing.calculate` | `leonardo.api.pricing.calculate` | `read` | Estimate API credits before you submit a job. |
| `prompt.improve` | `leonardo.api.prompt.improve` | `destructive` | Returns a improved prompt. |
| `prompt.randomize` | `leonardo.api.prompt.randomize` | `destructive` | Returns a random prompt. |
| `uploads.addGeneratedImageToDataset` | `leonardo.api.uploads.addGeneratedImageToDataset` | `write` | Upload a previously generated image to the dataset. |
| `uploads.prepareCanvasInitImage` | `leonardo.api.uploads.prepareCanvasInitImage` | `write` | Returns presigned details to upload an init image and a mask image to S3. |
| `uploads.prepareDatasetImage` | `leonardo.api.uploads.prepareDatasetImage` | `write` | Returns presigned details to upload a dataset image to S3. |
| `uploads.prepareInitImage` | `leonardo.api.uploads.prepareInitImage` | `write` | Returns presigned details to upload an init image to S3. |
| `uploads.prepareMedia` | `leonardo.api.uploads.prepareMedia` | `write` | Returns presigned POST credentials to upload a video or audio file directly to S3. |
| `variations.generateLcm` | `leonardo.api.variations.generateLcm` | `destructive` | Use credits to generate an LCM variation of an input image. |
| `variations.get` | `leonardo.api.variations.get` | `read` | Get the variation by ID. |
| `variations.refine` | `leonardo.api.variations.refine` | `destructive` | Perform instant refine on an LCM image. |
| `variations.removeBackground` | `leonardo.api.variations.removeBackground` | `destructive` | Create a no background variation of the provided image ID. |
| `variations.unzoom` | `leonardo.api.variations.unzoom` | `destructive` | Create an unzoom variation for the provided image ID. |
| `variations.upscale` | `leonardo.api.variations.upscale` | `destructive` | Create an upscale for the provided image ID. |
| `variations.upscaleAlchemy` | `leonardo.api.variations.upscaleAlchemy` | `destructive` | Perform Alchemy Upscale on an LCM image. |
| `variations.upscaleUniversal` | `leonardo.api.variations.upscaleUniversal` | `destructive` | Create a high resolution image using Universal Upscaler. |

## Auth

API key from Leonardo.Ai → API Access.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leonardo

## License

Apache-2.0
