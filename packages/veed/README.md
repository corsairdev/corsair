# @corsair-dev/veed

Run VEED video and audio jobs and retrieve the generated files.

## Install

```bash
pnpm add @corsair-dev/veed
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `backgroundRemoval.get` | `veed.api.backgroundRemoval.get` | `read` | Retrieve the current state of a video background removal job by its `job_id`. |
| `backgroundRemoval.submit` | `veed.api.backgroundRemoval.submit` | `destructive` | Start an asynchronous job that removes the background from a source video, keeping only the foreground subject. Accepts source videos up to 4K VEED charges credits when the job completes. |
| `backgroundRemovalFast.get` | `veed.api.backgroundRemovalFast.get` | `read` | Retrieve the current state of a video background removal (fast) job by its `job_id`. |
| `backgroundRemovalFast.submit` | `veed.api.backgroundRemovalFast.submit` | `destructive` | Start an asynchronous job that removes the background from a source video, keeping only the foreground subject. Faster generation; accepts source videos up to full HD (1080p) VEED charges credits when the job completes. |
| `backgroundRemovalGreenScreen.get` | `veed.api.backgroundRemovalGreenScreen.get` | `read` | Retrieve the current state of a video background removal (green screen) job by its `job_id`. |
| `backgroundRemovalGreenScreen.submit` | `veed.api.backgroundRemovalGreenScreen.submit` | `destructive` | Start an asynchronous job that keys the green screen out of a source video, keeping only the foreground subject. For footage shot against a green screen: the backdrop is keyed out rather than segmented, which is faster and cleaner than the segmenting models when a green screen is available VEED charges credits when the job completes. |
| `cleanAudio.get` | `veed.api.cleanAudio.get` | `read` | Retrieve the current state of a clean audio job by its `job_id`. |
| `cleanAudio.submit` | `veed.api.cleanAudio.submit` | `destructive` | Start an asynchronous job that removes background noise from speech, with the same model that powers Clean Audio in the VEED editor. Returns the cleaned recording as an audio file VEED charges credits when the job completes. |
| `cleanAudioVideo.get` | `veed.api.cleanAudioVideo.get` | `read` | Retrieve the current state of a clean audio (video) job by its `job_id`. |
| `cleanAudioVideo.submit` | `veed.api.cleanAudioVideo.submit` | `destructive` | Start an asynchronous job that removes background noise from speech, with the same model that powers Clean Audio in the VEED editor. Keeps the picture as it is and replaces only the audio track VEED charges credits when the job completes. |
| `dubbing.get` | `veed.api.dubbing.get` | `read` | Retrieve the current state of a dubbing job by its `job_id`. |
| `dubbing.submit` | `veed.api.dubbing.submit` | `destructive` | Start an asynchronous job that translates the speech in a video into another language, clones each speaker's voice to say the translation, and lip-syncs their faces to it. Returns the dubbed video VEED charges credits when the job completes. |
| `dubbingPro.get` | `veed.api.dubbingPro.get` | `read` | Retrieve the current state of a dubbing pro job by its `job_id`. |
| `dubbingPro.submit` | `veed.api.dubbingPro.submit` | `destructive` | Start an asynchronous job that translates the speech in a video into another language, clones each speaker's voice to say the translation, and lip-syncs their faces to it. Returns the dubbed video VEED charges credits when the job completes. |
| `fabric.get` | `veed.api.fabric.get` | `read` | Retrieve the current state of a fabric-1.0 job by its `job_id`. |
| `fabric.submit` | `veed.api.fabric.submit` | `destructive` | Start an asynchronous job that animates a source image to lip-sync it to an audio track, producing a talking video at the resolution you choose VEED charges credits when the job completes. |
| `fabricH3.get` | `veed.api.fabricH3.get` | `read` | Retrieve the current state of a Fabric H3 job by its `job_id`. |
| `fabricH3.submit` | `veed.api.fabricH3.submit` | `destructive` | Start an asynchronous job that animates a source image to speak an audio recording. A text prompt can describe the scene and the motion VEED charges credits when the job completes. |
| `lipsync.get` | `veed.api.lipsync.get` | `read` | Retrieve the current state of a Lipsync 2.0 job by its `job_id`. |
| `lipsync.submit` | `veed.api.lipsync.submit` | `destructive` | Start an asynchronous job that re-renders a source video with the speaker's mouth matched to a new audio track — for dubbing, voice replacement, or a cleaner take VEED charges credits when the job completes. |
| `media.download` | `veed.api.media.download` | `read` | Download a generated audio or video file from a completed job. Files are limited to 25 MiB. |
| `reframe.get` | `veed.api.reframe.get` | `read` | Retrieve the current state of a reframe job by its `job_id`. |
| `reframe.submit` | `veed.api.reframe.submit` | `destructive` | Start an asynchronous job that turns a landscape video into a vertical 9:16 video. For each shot, the model picks a layout from the frames, the faces, who is speaking and the transcript: it follows the speaker, tracks a moving subject, fits a wide view, or stacks two panels (two people talking, or a speaker and their slides). Captions can be burned in VEED charges credits when the job completes. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/veed

## License

Apache-2.0
