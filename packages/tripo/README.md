# @corsair-dev/tripo

Generate, process and animate Tripo 3D models and read asynchronous task status.

## Install

```bash
pnpm add @corsair-dev/tripo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `tripo.api.account.getBalance` | `read` | Read available and frozen credits and the USD equivalents. |
| `account.listUsage` | `tripo.api.account.listUsage` | `read` | Read recent task credit usage. |
| `account.listUsageHistory` | `tripo.api.account.listUsageHistory` | `read` | List successful billed tasks within a time window, with cursor pagination. |
| `animations.checkRig` | `tripo.api.animations.checkRig` | `destructive` | Check whether a model can be rigged and return the recommended rig type. |
| `animations.retarget` | `tripo.api.animations.retarget` | `destructive` | Apply a preset animation to a rigged 3D model.The retargeting algorithm has been replaced in place with a faster, higher-quality version — there is no new version number and no request change is required. `bake_animation` has been removed upstream and never had any effect; it is still accepted but ignored. |
| `animations.rig` | `tripo.api.animations.rig` | `destructive` | Automatically add a skeleton rig to a 3D model. Run rig-check first to verify compatibility. |
| `files.upload` | `tripo.api.files.upload` | `write` | Upload an image or model and return its reusable file token. |
| `generation.editMultiview` | `tripo.api.generation.editMultiview` | `destructive` | Edit existing multiview images. Apply consistent changes across all views. |
| `generation.imageToImage` | `tripo.api.generation.imageToImage` | `destructive` | Generate or edit an image from reference images. Supports editing, style transfer, and multi-image fusion. |
| `generation.imageToModel` | `tripo.api.generation.imageToModel` | `destructive` | Generate a 3D model from an image. The system infers geometry and texture from the input. See also P Series. |
| `generation.imageToMultiview` | `tripo.api.generation.imageToMultiview` | `destructive` | Generate multiview images from a single image. Useful as preprocessing for multiview-to-model, or for turntable previews. |
| `generation.imageToSplat` | `tripo.api.generation.imageToSplat` | `destructive` | Generate a 3D Gaussian Splat (.splat) from a single image. Gaussian Splatting is a modern 3D representation well-suited for high-quality real-time rendering and photorealistic scene reconstruction. The output .splat file can be loaded by mainstream Gaussian Splat viewers and renderers. Choose this endpoint for real-time rendering or photorealistic capture; use Image to 3D Model when you need a mesh, textures, or an editable asset. Fixed cost: 30 credits per generation. Typical generation time is around 4 minutes. |
| `generation.multiviewToModel` | `tripo.api.generation.multiviewToModel` | `destructive` | Generate a 3D model from multiview images. Multiple angles improve geometry accuracy and texture coverage. See also P Series. |
| `generation.textToImage` | `tripo.api.generation.textToImage` | `destructive` | Generate an image from a text prompt. Does not accept reference images — use image-to-image for that. |
| `generation.textToModel` | `tripo.api.generation.textToModel` | `destructive` | Generate a 3D model from a text prompt. Produces geometry, optional textures, and optional PBR material maps. See also P Series. |
| `mesh.complete` | `tripo.api.mesh.complete` | `destructive` | Complete segmented mesh parts and repair missing regions. |
| `mesh.decimate` | `tripo.api.mesh.decimate` | `destructive` | Reduce model polycount with three algorithm tiers. Use model=v3.0 for the newest retopology, which can also unwrap UVs in the same task (smart_uv); model=v2.0 (default) for smart highpoly-to-lowpoly retopology with clean topology preservation; or model=v1.0 for basic decimation.`smart_uv` does **not** produce a UV atlas preview. If you need that image, use Smart UV instead — it is a separate task type. |
| `mesh.fixForPrint` | `tripo.api.mesh.fixForPrint` | `destructive` | Check whether a 3D model is printable (watertightness, non-manifold geometry, and ratio of walls thinner than 1 mm), and optionally repair the mesh geometry automatically (type: autofix_3d_printer).Pricing- **Check only (autofix_3d_printer omitted or false):** **Free** (no precharge, no billing transaction). |
| `mesh.segment` | `tripo.api.mesh.segment` | `destructive` | Perform semantic segmentation on a 3D model and automatically split it into semantic parts using `v2.0-20260430` (default). Legacy `v1.0-20250506` was retired on December 1, 2026 and returns HTTP 400 (`code=2015`). |
| `mesh.smartSegment` | `tripo.api.mesh.smartSegment` | `destructive` | End-to-end smart segmentation pipeline. Submit via `task_id`, `file_token`, or URL. Supports `seg_type=image` and `seg_type=model` (GLB only). Differs from Mesh Segmentation: SmartSegment includes auto modeling; `/v3/mesh/segment` only segments an existing model. |
| `mesh.unwrapUv` | `tripo.api.mesh.unwrapUv` | `destructive` | Re-unwrap a 3D model's UVs and remap the existing textures, rigging and animation onto the new layout. Besides the model, the result also carries a UV atlas preview image. |
| `models.convert` | `tripo.api.models.convert` | `destructive` | Convert a 3D model to another format with optional mesh processing, texture baking, and export settings. |
| `models.import` | `tripo.api.models.import` | `destructive` | Import an external 3D model file into the Tripo platform for downstream processing. |
| `models.texture` | `tripo.api.models.texture` | `destructive` | Regenerate texture maps for an existing model. |
| `tasks.get` | `tripo.api.tasks.get` | `read` | Read one asynchronous task’s status, billing and any available assets. |
| `tasks.getMany` | `tripo.api.tasks.getMany` | `read` | Read up to 100 asynchronous tasks and see any missing IDs. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tripo

## License

Apache-2.0
