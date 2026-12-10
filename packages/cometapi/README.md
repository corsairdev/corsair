# @corsair-dev/cometapi

Call CometAPI for model catalog and key usage data, OpenAI-compatible chat, images, video, audio and embeddings, and provider-native generation routes.

## Install

```bash
pnpm add @corsair-dev/cometapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assetGroups.create` | `cometapi.api.assetGroups.create` | `destructive` | Create a character asset group. Virtual groups become active immediately. Real-person groups begin in pending status and require liveness verification. |
| `assetGroups.get` | `cometapi.api.assetGroups.get` | `destructive` | Read a group that belongs to the authenticated account. Pending real-person groups include a signed verification URL. |
| `assetGroups.getVerification` | `cometapi.api.assetGroups.getVerification` | `destructive` | Read the verification status using the expires and signature values from the signed verification URL. |
| `assetGroups.list` | `cometapi.api.assetGroups.list` | `destructive` | List groups that belong to the authenticated account. Filter by group type or status. |
| `assetGroups.startVerification` | `cometapi.api.assetGroups.startVerification` | `destructive` | Activate a verification session for a pending real-person group. Use the expires and signature values from the signed verification URL. |
| `assets.create` | `cometapi.api.assets.create` | `destructive` | Upload one image, video, or audio source to an active group. A real-person group accepts image assets only. Provide exactly one source field. For image assets, use JPEG, PNG, WebP, TIFF, GIF, HEIC, or HEIF, keep each image under 30 MB, keep both dimensions between 300 and 6000 pixels, and keep the width-to-height aspect ratio between 0.4 and 2.5. |
| `assets.get` | `cometapi.api.assets.get` | `read` | Read an asset that belongs to the authenticated account. Wait until status is active before using asset:// in a Seedance request. |
| `assets.list` | `cometapi.api.assets.list` | `read` | List assets that belong to the authenticated account. Filter by group or processing status. |
| `assets.upload` | `cometapi.api.assets.upload` | `destructive` | Upload an asset from a file to a Seedance asset group. |
| `chat.create` | `cometapi.api.chat.create` | `destructive` | Input and output tokens are billed at the selected model rate. Cap the generated tokens with max_completion_tokens. The n parameter multiplies generation. A timed-out request may still be charged. Check usage.get. |
| `embeddings.create` | `cometapi.api.embeddings.create` | `destructive` | Create embeddings for the supplied inputs. Input tokens are billed at the model rate. |
| `flux.generate` | `cometapi.api.flux.generate` | `destructive` | Generate an image using Flux. The model charges per generation. A timed-out request may still be charged. Check usage.get. |
| `flux.get` | `cometapi.api.flux.get` | `destructive` | Poll a native FLUX task with the top-level `id` returned by `POST /flux/v1/{model}`. `Ready` is the successful terminal state. Stop on `Error`, `Failed`, `Failure`, `Task not found`, `Request Moderated`, or `Content Moderated`; continue polling other states only within a bounded client timeout. |
| `gemini.generateContent` | `cometapi.api.gemini.generateContent` | `destructive` | Generate text or images with Gemini using the selected model. Billing depends on input and output. A timed-out request may still be charged. Check usage.get. |
| `grokVideos.edit` | `cometapi.api.grokVideos.edit` | `destructive` | Start a Grok video editing job from a source MP4 and a natural-language edit instruction. Poll the same query endpoint used by video generation. The selected model charges per generation or second. Check usage.get for the balance. |
| `grokVideos.generate` | `cometapi.api.grokVideos.generate` | `destructive` | Start a Grok Imagine Video 1.5 job. Save the returned `request_id`, then poll the result endpoint until the top-level status reaches a terminal state. The selected model charges per generation or second. Check usage.get for the balance. |
| `grokVideos.get` | `cometapi.api.grokVideos.get` | `destructive` | Use the `request_id` from a generation or edit request to query the top-level task status. The final video URL is temporary. The selected model charges per generation or second. Check usage.get for the balance. |
| `images.edit` | `cometapi.api.images.edit` | `destructive` | Edit an image using the selected model. The model charges per generation. A timed-out request may still be charged. Check usage.get. |
| `images.editGrok` | `cometapi.api.images.editGrok` | `destructive` | Edit an image with Grok using its JSON image and prompt fields. The selected model charges per generation. |
| `images.generate` | `cometapi.api.images.generate` | `destructive` | Generate images using the selected model. Charges depend on the model, image size and count. Check usage.get if a request times out. |
| `images.get` | `cometapi.api.images.get` | `destructive` | Poll an async image generation task by task ID. Use the `task_id` returned by an async `POST /v1/images/generations` request. |
| `klingAudio.generateFromText` | `cometapi.api.klingAudio.generateFromText` | `destructive` | Submit a text prompt and duration, then poll the returned task id through the generic Kling query route. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingAudio.generateFromVideo` | `cometapi.api.klingAudio.generateFromVideo` | `destructive` | Submit either a Kling `video_id` or an accessible `video_url`, then poll the returned task id through the generic Kling query route. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingAudio.synthesize` | `cometapi.api.klingAudio.synthesize` | `destructive` | Call Kling TTS via CometAPI POST /kling/v1/audio/tts to convert text to speech with multilingual voices, plus fixes for voice_id not found errors. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingImages.expand` | `cometapi.api.klingImages.expand` | `destructive` | Use Kling Image Expansion API via CometAPI to expand images beyond their original borders with controllable outpainting. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingImages.generate` | `cometapi.api.klingImages.generate` | `destructive` | Generate images with Kling via CometAPI: POST /kling/v1/images/generations supports prompt-driven image creation and image-reference generation. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingImages.generateFromImages` | `cometapi.api.klingImages.generateFromImages` | `destructive` | Use CometAPI's Kling Multi-Image to Image endpoint to generate a new image from subject, scene, and style image references. |
| `klingImages.generateOmni` | `cometapi.api.klingImages.generateOmni` | `destructive` | Create an asynchronous Kling Omni Image task. Poll `GET /kling/v1/images/omni-image/{task_id}` until the task reaches a terminal state. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingImages.getOmni` | `cometapi.api.klingImages.getOmni` | `destructive` | Get the status and result of a Kling Omni Image task by `task_id`. Use the `task_id` returned by `POST /kling/v1/images/omni-image`. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingModelRoutes.controlMotion` | `cometapi.api.klingModelRoutes.controlMotion` | `destructive` | Animate a character image with movement from a reference video. Save the returned task ID for status queries. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingModelRoutes.generateFromImage` | `cometapi.api.klingModelRoutes.generateFromImage` | `destructive` | Submit a source image with optional motion text, then receive a task ID for retrieving the generated video. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingModelRoutes.generateFromText` | `cometapi.api.klingModelRoutes.generateFromText` | `destructive` | Submit a prompt and receive a task ID for retrieving the generated video. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingModelRoutes.generateOmni` | `cometapi.api.klingModelRoutes.generateOmni` | `destructive` | Submit video inputs and save the returned task ID for status queries. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingModelRoutes.get` | `cometapi.api.klingModelRoutes.get` | `destructive` | Retrieve the status and outputs for a task created through a Kling model route by its task ID. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingTasks.get` | `cometapi.api.klingTasks.get` | `destructive` | Get a Kling task by operation group, action and task ID. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.addSelection` | `cometapi.api.klingVideos.addSelection` | `destructive` | Place normalized point coordinates on a chosen frame within the current session. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.animateAvatar` | `cometapi.api.klingVideos.animateAvatar` | `destructive` | Submit one avatar image and exactly one audio source. Poll the returned task id through the generic Kling query route. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.applyEffects` | `cometapi.api.klingVideos.applyEffects` | `destructive` | Submit an `effect_scene` plus a provider-specific `input` object. `callback_url` and `external_task_id` are optional. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.clearSelection` | `cometapi.api.klingVideos.clearSelection` | `destructive` | Clear active element selections in Kling multimodal video editing via CometAPI POST /kling/v1/videos/multi-elements/clear-selection for clean edits. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.controlMotion` | `cometapi.api.klingVideos.controlMotion` | `destructive` | Submit a character image and a reference motion video. The response contains a task ID that you can use for status queries. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.deleteSelection` | `cometapi.api.klingVideos.deleteSelection` | `destructive` | Use Kling Delete Video Selection API to remove selected elements from a multi-elements video edit via CometAPI, supporting multimodal video workflows. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.editElements` | `cometapi.api.klingVideos.editElements` | `destructive` | Send the `session_id`, `edit_mode`, and final edit prompt after the selection area has already been prepared. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.extend` | `cometapi.api.klingVideos.extend` | `destructive` | Extend an existing Kling video and return the new task. The model charges per generation. |
| `klingVideos.generateFromImage` | `cometapi.api.klingVideos.generateFromImage` | `destructive` | Submit one source image and receive a task id for later polling. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.generateFromImages` | `cometapi.api.klingVideos.generateFromImages` | `destructive` | Submit 2 to 4 images plus a motion prompt and receive a task id for later polling. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.generateFromText` | `cometapi.api.klingVideos.generateFromText` | `destructive` | Generate videos from text prompts with Kling via CometAPI POST /kling/v1/videos/text2video, then track task status and retrieve results by task ID. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.generateOmni` | `cometapi.api.klingVideos.generateOmni` | `destructive` | Use CometAPI POST /kling/v1/videos/omni-video to create Kling O1 video tasks and track status with the Omni query route. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.getOmni` | `cometapi.api.klingVideos.getOmni` | `destructive` | Use CometAPI GET /kling/v1/videos/omni-video/{task_id} to get Kling Omni video task status and results by task_id. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.identifyFace` | `cometapi.api.klingVideos.identifyFace` | `destructive` | Use Kling Lip-Sync API (POST /kling/v1/videos/identify-face) to detect faces in a video and drive accurate lip-sync video generation workflows. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.initializeSelection` | `cometapi.api.klingVideos.initializeSelection` | `destructive` | Send exactly one source: either `video_id` from a completed Kling video task, or `video_url` for an already-hosted video. The response opens the session used by later selection-editing calls. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.previewSelection` | `cometapi.api.klingVideos.previewSelection` | `destructive` | Use the Preview Selected Video Area endpoint to render a fast preview for chosen regions in Kling multimodal video edits via CometAPI. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.recognizeImage` | `cometapi.api.klingVideos.recognizeImage` | `destructive` | Submit one image and receive recognition flags such as head, face, cloth, or object segmentation presence. The selected model charges per generation or second. Check usage.get for the balance. |
| `klingVideos.syncLips` | `cometapi.api.klingVideos.syncLips` | `destructive` | Submit the `session_id` returned by face identification plus one or more `face_choose` mappings that connect target faces to audio segments. The selected model charges per generation or second. Check usage.get for the balance. |
| `messages.create` | `cometapi.api.messages.create` | `destructive` | Generate an Anthropic Messages API response. Input and output tokens are billed at the model rate. Set max_tokens for the generated token cap. A timed-out request may still be charged. Check usage.get. |
| `models.list` | `cometapi.api.models.list` | `read` | Returns the public CometAPI model catalog. This operation does not require an Authorization header. Use it to discover model IDs, provider names, capability tags, endpoint hints, and public pricing metadata before choosing a model. |
| `moderation.create` | `cometapi.api.moderation.create` | `destructive` | Checks text or multimodal input with a moderation model. The response is OpenAI-compatible and returns one `results` item for each moderated input. |
| `replicate.createPrediction` | `cometapi.api.replicate.createPrediction` | `destructive` | Submit a prediction request using a model id in the path and a provider-specific `input` object in the body. The selected model charges per generation or second. Check usage.get for the balance. |
| `replicate.getPrediction` | `cometapi.api.replicate.getPrediction` | `destructive` | Use the prediction id returned by the create endpoint. Keep polling until `output` is populated or `error` is not null. The selected model charges per generation or second. Check usage.get for the balance. |
| `responses.create` | `cometapi.api.responses.create` | `destructive` | Input and output tokens are billed at the model rate. Use max_output_tokens to cap generation. A timed-out request may still be charged. Check usage.get. |
| `runway.animateCharacter` | `cometapi.api.runway.animateCharacter` | `destructive` | Submit the request and save the returned id. Retrieve task details to read the status and output URLs. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.dubVoice` | `cometapi.api.runway.dubVoice` | `destructive` | Translate spoken audio into a target language with the Runway API. Save the returned id and retrieve the task to obtain its output. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.generateFromImage` | `cometapi.api.runway.generateFromImage` | `destructive` | Submit a JSON request and save the returned id. Use GET /runwayml/v1/tasks/{id} to retrieve the result. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.generateFromText` | `cometapi.api.runway.generateFromText` | `destructive` | Submit a JSON request and save the returned id. Use GET /runwayml/v1/tasks/{id} to retrieve the result. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.generateImage` | `cometapi.api.runway.generateImage` | `destructive` | Submit a JSON request and save the returned id. Use GET /runwayml/v1/tasks/{id} to retrieve the result. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.generateSound` | `cometapi.api.runway.generateSound` | `destructive` | Generate sound effects or audio scenes from a text prompt with the Runway API. Save the returned id and retrieve the task to obtain its output. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.get` | `cometapi.api.runway.get` | `destructive` | Retrieve a task created through /runwayml/v1 using an API key from the same CometAPI account. A newly created task may not yet include status. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.isolateVoice` | `cometapi.api.runway.isolateVoice` | `destructive` | Separate speech from background audio with the Runway API. Save the returned id and retrieve the task to obtain its output. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.synthesizeSpeech` | `cometapi.api.runway.synthesizeSpeech` | `destructive` | Convert text into speech with a preset voice or reference audio using the Runway API. Save the returned id and retrieve the task to obtain its output. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.transformSpeech` | `cometapi.api.runway.transformSpeech` | `destructive` | Convert recorded dialogue into a selected voice with the Runway API. Save the returned id and retrieve the task to obtain its output. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.transformVideo` | `cometapi.api.runway.transformVideo` | `destructive` | Submit the request and save the returned id. Retrieve task details to read the status and output URLs. The selected model charges per generation or second. Check usage.get for the balance. |
| `runway.upscale` | `cometapi.api.runway.upscale` | `destructive` | Submit the request and save the returned id. Retrieve task details to read the status and output URLs. The selected model charges per generation or second. Check usage.get for the balance. |
| `speech.create` | `cometapi.api.speech.create` | `destructive` | Synthesize speech from text at the selected model rate. A timed-out request may still be charged. Check usage.get. |
| `transcriptions.create` | `cometapi.api.transcriptions.create` | `destructive` | Transcribe an audio file at the selected model rate. A timed-out request may still be charged. Check usage.get. |
| `translations.create` | `cometapi.api.translations.create` | `destructive` | Translate speech in an audio file to English at the selected model rate. A timed-out request may still be charged. Check usage.get. |
| `usage.get` | `cometapi.api.usage.get` | `read` | Retrieve usage, quota, expiration, and model-limit details for the CometAPI API key sent in the bearer Authorization header. |
| `videos.download` | `cometapi.api.videos.download` | `destructive` | Download the finished video from the shared videos API as bytes. The selected model charges per generation or second. Check usage.get for the balance. |
| `videos.generate` | `cometapi.api.videos.generate` | `destructive` | Create a Flux 3 video from text, one reference image URL, or opening and closing frames. The selected model charges per generation or second. Check usage.get for the balance. |
| `videos.generateHappyHorse` | `cometapi.api.videos.generateHappyHorse` | `destructive` | Submit a HappyHorse video generation and return the task. The model charges for each generation or video second. |
| `videos.generateMiniMaxH3` | `cometapi.api.videos.generateMiniMaxH3` | `destructive` | Submit a MiniMaxH3 video generation and return the task. The model charges for each generation or video second. |
| `videos.generateOmni` | `cometapi.api.videos.generateOmni` | `destructive` | Submit a Omni video generation and return the task. The model charges for each generation or video second. |
| `videos.generateOmniJson` | `cometapi.api.videos.generateOmniJson` | `destructive` | Submit an Omni video generation with JSON inputs and return the task. The model charges for each generation or video second. |
| `videos.generateSeedance` | `cometapi.api.videos.generateSeedance` | `destructive` | Submit a Seedance video generation and return the task. The model charges for each generation or video second. |
| `videos.generateVeo` | `cometapi.api.videos.generateVeo` | `destructive` | Submit a Veo video generation and return the task. The model charges for each generation or video second. |
| `videos.generateVidu` | `cometapi.api.videos.generateVidu` | `destructive` | Submit a Vidu video generation and return the task. The model charges for each generation or video second. |
| `videos.generateWan` | `cometapi.api.videos.generateWan` | `destructive` | Submit a Wan video generation and return the task. The model charges for each generation or video second. |
| `videos.get` | `cometapi.api.videos.get` | `destructive` | Get the status of a video task from the shared videos API. The selected model charges per generation or second. Check usage.get for the balance. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cometapi

## License

Apache-2.0
