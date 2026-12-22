// Generated with endpoints/operation-types.ts from Meshy's OpenAPI spec:
// one entry per operation in meshy-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { meshySchemaEntry } from './openapi-schema';
import { createMeshyOperation as op } from './operations';

export const meshyEndpointsNested = {
	animations: {
		create: op('animations.create'),
		listLibrary: op('animations.listLibrary'),
	},
	balance: {
		get: op('balance.get'),
	},
	convert: {
		create: op('convert.create'),
	},
	imageTo3d: {
		create: op('imageTo3d.create'),
	},
	imageToImage: {
		create: op('imageToImage.create'),
	},
	modelEdit: {
		create: op('modelEdit.create'),
	},
	multiImageTo3d: {
		create: op('multiImageTo3d.create'),
	},
	print: {
		analyze: op('print.analyze'),
		createMultiColor: op('print.createMultiColor'),
		repair: op('print.repair'),
		split: op('print.split'),
	},
	relief: {
		create: op('relief.create'),
	},
	remesh: {
		create: op('remesh.create'),
	},
	resize: {
		create: op('resize.create'),
	},
	retexture: {
		create: op('retexture.create'),
	},
	rigging: {
		check: op('rigging.check'),
		create: op('rigging.create'),
	},
	tasks: {
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
	},
	textTo3d: {
		create: op('textTo3d.create'),
	},
	textToImage: {
		create: op('textToImage.create'),
	},
	textToMotion: {
		create: op('textToMotion.create'),
	},
	usage: {
		listTasks: op('usage.listTasks'),
	},
	uvUnwrap: {
		create: op('uvUnwrap.create'),
	},
	videoToMotion: {
		create: op('videoToMotion.create'),
	},
} as const;

export const meshyEndpointSchemas = {
	'animations.create': meshySchemaEntry('animations.create'),
	'animations.listLibrary': meshySchemaEntry('animations.listLibrary'),
	'balance.get': meshySchemaEntry('balance.get'),
	'convert.create': meshySchemaEntry('convert.create'),
	'imageTo3d.create': meshySchemaEntry('imageTo3d.create'),
	'imageToImage.create': meshySchemaEntry('imageToImage.create'),
	'modelEdit.create': meshySchemaEntry('modelEdit.create'),
	'multiImageTo3d.create': meshySchemaEntry('multiImageTo3d.create'),
	'print.analyze': meshySchemaEntry('print.analyze'),
	'print.createMultiColor': meshySchemaEntry('print.createMultiColor'),
	'print.repair': meshySchemaEntry('print.repair'),
	'print.split': meshySchemaEntry('print.split'),
	'relief.create': meshySchemaEntry('relief.create'),
	'remesh.create': meshySchemaEntry('remesh.create'),
	'resize.create': meshySchemaEntry('resize.create'),
	'retexture.create': meshySchemaEntry('retexture.create'),
	'rigging.check': meshySchemaEntry('rigging.check'),
	'rigging.create': meshySchemaEntry('rigging.create'),
	'tasks.delete': meshySchemaEntry('tasks.delete'),
	'tasks.get': meshySchemaEntry('tasks.get'),
	'tasks.list': meshySchemaEntry('tasks.list'),
	'textTo3d.create': meshySchemaEntry('textTo3d.create'),
	'textToImage.create': meshySchemaEntry('textToImage.create'),
	'textToMotion.create': meshySchemaEntry('textToMotion.create'),
	'usage.listTasks': meshySchemaEntry('usage.listTasks'),
	'uvUnwrap.create': meshySchemaEntry('uvUnwrap.create'),
	'videoToMotion.create': meshySchemaEntry('videoToMotion.create'),
} satisfies RequiredPluginEndpointSchemas<typeof meshyEndpointsNested>;

export const meshyEndpointMeta = {
	'animations.create': {
		riskLevel: 'destructive',
		description:
			'Makes a rigged character move: applies one animation from the library (`action_id`), several of them joined into one file (`action_ids`), or a clip from Text to Motion or Video to Motion (`motion_task_id`). Find library IDs with animations.listLibrary. Each animation in a task is charged, so a task with `action_ids` costs more than one with `action_id` or `motion_task_id`. Returns the task object (`type: animate`) with 202; read the result with tasks.get.',
	},
	'animations.listLibrary': {
		riskLevel: 'read',
		description:
			'Returns the animations in the library, with the `action_id` to send when you create an Animation task. The filters combine; without any, you get the whole library. The response is a bare array ordered by `action_id`, not a page: there is no `data` wrapper and no pagination. Calling it is free.',
	},
	'balance.get': {
		riskLevel: 'read',
		description:
			"Returns the credit balance of the account that owns the API key. On a team with a shared credit pool, the values are the pool's. Calling it is free.",
	},
	'convert.create': {
		riskLevel: 'destructive',
		description:
			'Converts a 3D model to other file formats, from a Meshy task (`input_task_id`) or your own model file (`model_url`). On v2, a `model_url` upload keeps its size, and STL and 3MF files are scaled down to at most 150 mm on the longest side for a model Meshy generated (see `target_formats`). Returns the task object (`type: convert`) with 202; read the result with tasks.get.',
	},
	'imageTo3d.create': {
		riskLevel: 'destructive',
		description:
			'Turns one image into a 3D model, textured or untextured, in the formats you choose. Returns the task object with `202 Accepted`; its `type` is `image-to-3d`. The task runs in the background: read its result with tasks.get, or get it by webhook.',
	},
	'imageToImage.create': {
		riskLevel: 'destructive',
		description:
			"Generates a new image from one to five reference images and a prompt. By default a single image comes back as a PNG with a transparent background; send `background: opaque` to keep the generated background. Sending v1's `remove_background` returns `400`. Returns `202` with the task object (`type` `image-to-image`, also for multi-view tasks). Read the result with tasks.get.",
	},
	'modelEdit.create': {
		riskLevel: 'destructive',
		description:
			"Reshapes a model as `prompt` describes, around the faces in `selection_face_indices`, or anywhere on the model when it is left out. Send `input_task_id` or `model_url`. Meshy checks the model while it handles the request: a textured model, one over 4,000,000 faces (or, when its size is known up front, over 4,000,000 vertices or 128 MiB of geometry) returns 400 (code `input_file_invalid` for `model_url`, `input_task_unsupported` for `input_task_id`), one it can't read returns 400 (code `input_file_invalid`), and so does a `model_url` file that isn't watertight (the message names `POST /openapi/v2/print/repair`, which is print.repair, to run first; then send that task as `input_task_id`). A Repair Printability task whose model still has holes, or one Meshy can't measure, returns 400 (code `input_task_unsupported`) and can't be edited; a `model_url` file Meshy can't measure returns 400 (code `input_file_invalid`). Meshy turns the selected faces into a 16 x 16 x 16 grid of cells over the model, as the Meshy web app's editor does, so an edit reaches about one sixteenth of the model's longest side around them; an index that isn't a face of the model, or a selection that covers no cell, returns 400 (code `parameter_out_of_range`). A refused request costs nothing. The task costs 20 credits and is refunded if it fails. When selection processing is busy, the request returns 429 (code `rate_limit_exceeded`, message `Selection processing is busy; try again shortly`); retry after a few seconds. The result is one untextured GLB and a preview image; Meshy regenerates the whole mesh, so its faces are numbered anew. Returns the task object (`type: model-edit`) with 202; read the result with tasks.get.",
	},
	'multiImageTo3d.create': {
		riskLevel: 'destructive',
		description:
			'Turns one to four images of the same object, taken from different angles, into one 3D model. Returns the task object with `202 Accepted`; its `type` is `multi-image-to-3d`. The task runs in the background: read its result with tasks.get, or get it by webhook.',
	},
	'print.analyze': {
		riskLevel: 'write',
		description:
			'Checks whether a 3D model is ready to print: holes, non-manifold edges, degenerate faces, and walls too thin for your printer. Wall thickness is always checked, by default for an FDM print 150 mm tall (see `PrintAnalyzeRequest`). It never changes the model. The endpoint is free (`consumed_credits` is 0) and works on every plan, including the free plan, so it never returns `402`. Returns `202` with the task object (`type` `print-analyze`). If `input_task_id` names a task Meshy has already analyzed at the same printer type and print size, the task is created already SUCCEEDED, the `202` body has the result in `output`; a webhook is still sent. Check `status` before you poll tasks.get.',
	},
	'print.createMultiColor': {
		riskLevel: 'destructive',
		description:
			"Turns a textured 3D model into a multi-color 3MF file, with the model's colors reduced to a filament palette and a slicer preset for your printer brand. The model must have color: a base color texture, or vertex colors for the `cartoon` style. Most inputs are checked when you create the task and return `400` if they lack the color that `style` needs; some, such as an `.fbx` upload, are only checked once the task runs, and the task then fails with `model_missing_texture`. The 3MF file has its origin at the bottom. For a model Meshy generated, it's scaled down to at most 150 mm on the longest side; uploaded and resized models keep their own size. Returns `202` with the task object (`type` `print-multi-color`). Read the result with tasks.get.",
	},
	'print.repair': {
		riskLevel: 'destructive',
		description:
			'Repairs a 3D model for printing: closes holes, fixes broken geometry, and thickens walls too thin for your printer. Wall thickness is always checked, by default for an FDM print 150 mm tall (see `PrintRepairRequest`). The model is never scaled. A repair takes about 20 seconds, or about 100 seconds when walls are thickened. Returns `202` with the task object (`type` `print-repair`); the top-level `intended_print` is already in that response. Read the result with tasks.get.',
	},
	'print.split': {
		riskLevel: 'destructive',
		description:
			"Cuts a generated model into parts you can print separately, either where Meshy chooses or along the parts or colors you name, with optional connectors so the pieces fit back together. By default the parts come back as flat-colored geometry, without the input's texture; `keep_texture: true` keeps a textured input's texture on every part. With `mode` `by_parts` or `by_color`, Meshy reads your prompt before it answers, so the create request can take up to about a minute. Returns `202` with the task object (`type` `print-split`), plus top-level `prompt_ignored: true` when Meshy used the parts it identified instead of your prompt. Read the result with tasks.get.",
	},
	'relief.create': {
		riskLevel: 'destructive',
		description:
			"Turns one photo into a bas-relief model (by default a GLB in meters; `target_formats` picks the formats, and `color_mapping` colors the GLB, OBJ, FBX, and USDZ with the photo) and a 16-bit grayscale depth map (PNG), for 3D printing, laser engraving and CNC carving. With `should_generate_model` `false`, the task makes the depth map only. Returns `202` with the task object (`type` `relief`). A Relief task can't be canceled, and endpoints that take a model as input (Remesh, Convert, Auto Split and others) refuse its ID with `403`. Read the result with tasks.get.",
	},
	'remesh.create': {
		riskLevel: 'destructive',
		description:
			"Rebuilds a model's mesh with a new topology and face count, from a Meshy task (`input_task_id`) or your own model file (`model_url`), and returns it in the formats listed in `target_formats` (GLB by default). A `quad` mesh keeps its quads in OBJ and FBX files. For a real-world size, run Resize on the result. The v1 keys `resize_height`, `resize_longest_side`, `origin_at`, `auto_size` and `convert_format_only` were removed: a body that contains any of them returns 400, even when the value is `null` or `false`. Returns the task object (`type: remesh`) with 202; read the result with tasks.get.",
	},
	'resize.create': {
		riskLevel: 'destructive',
		description:
			'Scales a 3D model to a real-world size, in meters, and sets where its origin goes, from a Meshy task (`input_task_id`) or your own model file (`model_url`). Returns the task object (`type: resize`) with 202; read the result with tasks.get.',
	},
	'retexture.create': {
		riskLevel: 'destructive',
		description:
			'Generates new textures for an existing 3D model from a text prompt, a reference image, or up to four views of the object. Returns the task object with `202 Accepted`; its `type` is `retexture`. The task runs in the background: read its result with tasks.get, or get it by webhook.',
	},
	'rigging.check': {
		riskLevel: 'destructive',
		description:
			"Creates a task that checks whether Meshy can rig and animate the model of one of your tasks, and which `animation_type` it fits, from the task's preview image. Returns `202` with the task object (`type` `rig-check`); read the answer in `output` with tasks.get when the task is SUCCEEDED. The check is optional: a Rigging task doesn't read it.",
	},
	'rigging.create': {
		riskLevel: 'destructive',
		description:
			"Adds a skeleton to a character model so it can be animated. Every rigged character also comes with a walking and a running animation. To animate the rig, pass the task's `id` to animations.create. Returns the task object (`type: rig`) with 202; read the result with tasks.get. Meshy checks the pose while the task runs: a model with no humanoid character, or one Meshy can't rig automatically, fails its task with the `task_error` code `model_not_riggable`, and Meshy refunds its credits.",
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes a task. This can't be undone, and the task then returns `404` on every route. Deleting a `PENDING` task refunds its credits. An `IN_PROGRESS` task can't be deleted (`409`): wait for a final status, then delete it. Creative Lab tasks can't be deleted here and return `404`. Returns `200` with an empty body.",
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Returns one task of any type, including tasks created on v1. Read every v2 task here: there are no per-endpoint read routes on v2. While the task is `PENDING` or `IN_PROGRESS`, read it again after about 5 seconds: Meshy sends the wait in a `Retry-After` header, which this operation does not return, and its docs use 5 seconds when the header is missing. A webhook avoids polling. Creative Lab tasks, and tasks that were not created through the API, return `404`.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Returns one page of your API tasks of every type, newest first by default, as `{"data": [...], "has_more": ...}`. Each item is a full task object, the same one tasks.get returns, except that `preceding_tasks` is always `0`. Tasks created on v1 are included. Creative Lab tasks are not, and neither are tasks whose files a team content check already withheld. There is no total count: request the next page while `has_more` is `true`.',
	},
	'textTo3d.create': {
		riskLevel: 'destructive',
		description:
			"Creates a Text to 3D task and returns the task object with `202`. The task runs in the background: read its result with tasks.get, or get it by webhook. One route makes three kinds of task, picked by `mode` and `should_texture`: - Omit `mode` for a one-call task, `type` `text-to-3d`. `should_texture` (default `true`) picks a textured model, which needs `texture_model`, or the mesh only (`false`). - `mode: preview` makes an untextured mesh, `type` `text-to-3d-preview`. - `mode: refine` with `preview_task_id` textures a preview's mesh, `type` `text-to-3d-refine`. `mode` is deprecated and stops working on March 15, 2027: make new models in one call. The `type` filter `text-to-3d` on tasks.list lists all three kinds; `text-to-3d-preview` and `text-to-3d-refine` list one kind each.",
	},
	'textToImage.create': {
		riskLevel: 'destructive',
		description:
			"Generates an image from a text prompt. By default a single image comes back as a PNG with a transparent background; send `background: opaque` to keep the generated background. Sending v1's `remove_background` returns `400`. Returns `202` with the task object (`type` `text-to-image`, also for multi-view tasks). Read the result with tasks.get.",
	},
	'textToMotion.create': {
		riskLevel: 'destructive',
		description:
			"Generates a character animation clip from a text prompt. To play it on a `biped` rig, pass the task's `id` as `motion_task_id` to animations.create. A prompt blocked by content moderation returns 403. Returns the task object (`type: text-to-motion`) with 202; read the result with tasks.get.",
	},
	'usage.listTasks': {
		riskLevel: 'read',
		description:
			"Returns one page of your team's finished tasks and the credits each one used, newest first by default, for billing exports and cost reports. Calling it is free. The API key must belong to an active member of a Studio or Enterprise team (any member, not only owners and admins); other keys get `403`. Listed: tasks that finished as `SUCCEEDED` or `FAILED` and were created inside the window, by every member of the team, and by people who have left it from the time they were in the team, including deleted and expired tasks. Not listed: `PENDING`, `IN_PROGRESS` and `CANCELED` tasks, Creative Lab tasks, and, unless you ask for them with `sources`, tasks run by Meshy's AI agents and work done in the Meshy web app. Desktop Agent LLM and search charges aren't included. If the team has a data retention period, the window starts no earlier than that period allows.",
	},
	'uvUnwrap.create': {
		riskLevel: 'destructive',
		description:
			'Generates a fresh UV layout for a 3D model, ready to texture. UV Unwrap works on meshes up to a maximum face count: when the face count is known up front, a larger mesh returns 400 with the limit in the message; otherwise the task fails. Run Remesh first to lower the face count. Returns the task object (`type: uv-unwrap`) with 202; read the result with tasks.get.',
	},
	'videoToMotion.create': {
		riskLevel: 'destructive',
		description:
			"Turns a video of a person moving into a GLB motion clip as long as the video, at 30 frames per second. Meshy downloads and checks the video while it handles the request: a video it can't download returns 400 (code `input_download_failed`), and one outside the limits returns 400 (code `input_file_invalid`), its message naming the limit. Stills from the video blocked by content moderation return 403 (code `moderation_blocked_nsfw`). A refused request costs nothing. The task costs 5 credits per second of video, rounded, and is refunded if it fails. When video processing is busy, the request returns 429 (code `rate_limit_exceeded`, message `Video processing is busy; try again shortly`); retry after a few seconds. Meshy deletes the video when the task finishes. To play the clip on a `biped` rig, pass the task's `id` as `motion_task_id` to animations.create. Returns the task object (`type: video-to-motion`) with 202; read the result with tasks.get.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof meshyEndpointsNested>;
