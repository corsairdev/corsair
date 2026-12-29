// Generated from Meshy's OpenAPI spec (https://docs.meshy.ai/api/v2/openapi.yaml,
// fetched 2026-12-08); meshy-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MeshyJsonValue =
	| null
	| boolean
	| number
	| string
	| MeshyJsonValue[]
	| { [key: string]: MeshyJsonValue | undefined };

export const MESHY_OPERATION_IDS = [
	'animations.create',
	'animations.listLibrary',
	'balance.get',
	'convert.create',
	'imageTo3d.create',
	'imageToImage.create',
	'modelEdit.create',
	'multiImageTo3d.create',
	'print.analyze',
	'print.createMultiColor',
	'print.repair',
	'print.split',
	'relief.create',
	'remesh.create',
	'resize.create',
	'retexture.create',
	'rigging.check',
	'rigging.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'textTo3d.create',
	'textToImage.create',
	'textToMotion.create',
	'usage.listTasks',
	'uvUnwrap.create',
	'videoToMotion.create',
] as const;

export type MeshyOperationId = (typeof MESHY_OPERATION_IDS)[number];

/** The kind of task, set by the endpoint that created it. Text to 3D has three: `text-to-3d-preview`, `text-to-3d-refine`, and `text-to-3d` for a one-call task. The `type` filter of tasks.list and the `endpoints` filter of usage.listTasks take the same values. */
export type MeshyTaskTypeInput =
	| 'text-to-3d-preview'
	| 'text-to-3d-refine'
	| 'text-to-3d'
	| 'image-to-3d'
	| 'multi-image-to-3d'
	| 'remesh'
	| 'convert'
	| 'resize'
	| 'uv-unwrap'
	| 'model-edit'
	| 'rig'
	| 'rig-check'
	| 'animate'
	| 'text-to-motion'
	| 'video-to-motion'
	| 'retexture'
	| 'text-to-image'
	| 'image-to-image'
	| 'print-multi-color'
	| 'print-analyze'
	| 'print-repair'
	| 'print-split'
	| 'relief';

/** The `output` of an Animation task. A file that wasn't produced is `null`. */
export type MeshyAnimateOutput = {
	/** The animated character as a GLB file. */
	animation_glb_url?: string | null;
	/** The animated character as an FBX file. */
	animation_fbx_url?: string | null;
	/** The animation as a USDZ file, after the `fbx2usdz` operation. `null` otherwise. */
	processed_usdz_url?: string | null;
	/** The skeleton and its animation without the mesh, after the `extract_armature` operation. `null` otherwise. */
	processed_armature_fbx_url?: string | null;
	/** The FBX at the requested frame rate, after the `change_fps` operation. `null` otherwise. */
	processed_animation_fps_fbx_url?: string | null;
};

/** An Animation task (`type` is `animate`). */
export type MeshyAnimateTask = MeshyTaskBase & {
	type?: 'animate' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyAnimateOutput | null;
};

/** One animation in the library. */
export type MeshyAnimationLibraryEntry = {
	/** The ID to send as `action_id` or in `action_ids` when you create an Animation task. Stable and unique, but not contiguous. */
	action_id?: number | null;
	/** The animation's display name. Not unique; use `action_id` or `key` as the identity. */
	name?: string | null;
	/** The animation's unique key, such as `Big_Wave_Hello`. */
	key?: string | null;
	/** The animation's category, such as `DailyActions`. For a `quadruped` animation, an animal, such as `dog`. */
	category?: string | null;
	/** The animation's subcategory, such as `Interacting`. */
	sub_category?: string | null;
	/** An animated GIF preview. */
	preview_url?: string | null;
	/** The kind of rig the animation plays on. A rig takes only animations of its own type. */
	rig_type?: string | null;
};

/** A credit balance. */
export type MeshyBalance = {
	/** The credits you can spend right now. Usually `monthly_credits` plus `permanent_credits`; lower when a member credit limit or an Enterprise workspace credit limit applies to you. An API key credit limit isn't counted here. */
	balance?: number | null;
	/** Credits from your plan's monthly allowance. Unused ones are cleared at the next monthly refresh, at `monthly_resets_at`. */
	monthly_credits?: number | null;
	/** Credits that don't expire, such as purchased credit packs and rewards. */
	permanent_credits?: number | null;
	/** The next monthly refresh, in Unix milliseconds. `null` when the account has no refresh date. On an account that doesn't refresh monthly, it can be a time in the past. */
	monthly_resets_at?: number | null;
};

/** A Convert task (`type` is `convert`). */
export type MeshyConvertTask = MeshyTaskBase & {
	type?: 'convert' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyMeshOutput | null;
};

/** The `output` of a Text to Image or Image to Image task. */
export type MeshyImageGenOutput = {
	/** Links to the generated images. Never `null`. */
	image_urls?: Array<string> | null;
};

/** The `output` of an Image to 3D or Multi-Image to 3D task. */
export type MeshyImageTo3DOutput = {
	model_urls?: MeshyModelURLs | null;
	/** A PNG preview of the model with a transparent background, or `null` if none was rendered. */
	thumbnail_url?: string | null;
	/** Previews from four sides, or `null` unless the request set `multi_view_thumbnails`. */
	thumbnail_urls?: MeshyThumbnailURLs | null;
	texture_urls?: MeshyTextureURLs | null;
	/** The face count a Smart Topology task (`meshy-t2`, `meshy-t2.5` or `meshy-t3-preview`) generated at - the one sent, the one `auto_polycount` picked, or the model default. A `meshy-t3-preview` quad task counts quads. Omitted for other tasks. */
	target_polycount?: number | null;
	/** The low-poly model. Present only when the request sent `add_low_poly: true` and the task is `SUCCEEDED`, and then always an object; read its `status`. Absent after the low-poly model is deleted on its own. */
	low_poly?: MeshyLowPoly | null;
};

/** An Image to 3D task (`type` is `image-to-3d`). */
export type MeshyImageTo3DTask = MeshyTaskBase & {
	type?: 'image-to-3d' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyImageTo3DOutput | null;
};

/** An Image to Image task (`type` is `image-to-image`), single image or multi-view. */
export type MeshyImageToImageTask = MeshyTaskBase & {
	type?: 'image-to-image' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyImageGenOutput | null;
};

/** The low-poly model of a task created with `add_low_poly: true`. When Meshy can't make it, the task still succeeds, `status` is `FAILED`, `id`, `model_urls` and `thumbnail_url` are `null`, and Meshy refunds its 10 credits, so the task's `consumed_credits` leaves them out. Send `id` as… */
export type MeshyLowPoly = {
	/** The low-poly model's task ID, or `null` when `status` is `FAILED`. */
	id?: string | null;
	status?: string | null;
	/** Download URLs keyed by format, `glb` plus each format in `low_poly_target_formats`, or `null` when `status` is `FAILED`. */
	model_urls?: Record<string, string> | null;
	/** An untextured preview image of the detailed model's shape, or `null` when `status` is `FAILED` or Meshy has no preview image for it. */
	thumbnail_url?: string | null;
	/** Why Meshy couldn't make the low-poly model, or `null` unless `status` is `FAILED`. */
	task_error?: MeshyTaskError | null;
};

/** The `output` of a Convert or Resize task. These tasks have no preview image. `texture_urls` lists the input task's texture maps (empty for `model_url`), and a textured `obj` comes with an `mtl`. */
export type MeshyMeshOutput = {
	model_urls?: MeshyModelURLs | null;
	texture_urls?: MeshyTextureURLs | null;
};

/** The `output` of a Retexture or Remesh task. */
export type MeshyModel3DOutput = {
	model_urls?: MeshyModelURLs | null;
	/** A PNG preview of the model with a transparent background, or `null` if none was rendered. */
	thumbnail_url?: string | null;
	texture_urls?: MeshyTextureURLs | null;
};

/** A Model Edit task (`type` is `model-edit`). Its `output.model_urls` has one untextured `glb`, whose faces are numbered anew. */
export type MeshyModelEditTask = MeshyTaskBase & {
	type?: 'model-edit' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyModelWithThumbnailOutput | null;
};

/** The `output` of a Multi-Color Print task. It has no preview image. */
export type MeshyModelOnlyOutput = {
	model_urls?: MeshyModelURLs | null;
};

/** Signed links to the model files, keyed by format. Only formats the task produced are keys; a format it didn't produce is absent, never `null`. Links stop working at the task's `expires_at`. */
export type MeshyModelURLs = {
	glb?: string | null;
	fbx?: string | null;
	gltf?: string | null;
	usdz?: string | null;
	obj?: string | null;
	/** The material file of a textured `obj`. */
	mtl?: string | null;
	vox?: string | null;
	blend?: string | null;
	stl?: string | null;
	'3mf'?: string | null;
	/** The model before remeshing, when the request asked to keep it. */
	pre_remeshed_glb?: string | null;
};

/** The `output` of a UV Unwrap or Model Edit task. */
export type MeshyModelWithThumbnailOutput = {
	model_urls?: MeshyModelURLs | null;
	/** A preview image of the model, or `null` if none was rendered. */
	thumbnail_url?: string | null;
};

/** A Multi-Image to 3D task (`type` is `multi-image-to-3d`). */
export type MeshyMultiImageTo3DTask = MeshyTaskBase & {
	type?: 'multi-image-to-3d' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyImageTo3DOutput | null;
};

/** The `output` of an Analyze Printability task. It has no file links. */
export type MeshyPrintAnalyzeOutput = {
	/** The verdict, or `null` if there is none. */
	printability?: MeshyPrintAnalyzeOutputPrintability | null;
};

/** The mesh measurements behind a printability verdict. */
export type MeshyPrintAnalyzeOutputMetrics = {
	/** Whether the model is a closed surface. */
	is_watertight?: boolean | null;
	/** The model's volume, in its own units cubed. */
	volume?: number | null;
	/** The number of non-manifold edges. */
	non_manifold_edges?: number | null;
	/** The number of degenerate faces. */
	degenerate_faces?: number | null;
	/** The number of holes. */
	holes?: number | null;
};

/** A printability verdict. Every key is always present, except that a task created on v1 without a printer type or print size has no `intended_print` or `thin_walls`. */
export type MeshyPrintAnalyzeOutputPrintability = {
	/** The verdict, or `unknown` when the model couldn't be evaluated. It's the worse of the mesh checks and `thin_walls.status`. */
	status?: string | null;
	/** `error_count` plus `warning_count`. */
	issue_count?: number | null;
	/** How many checks failed. */
	error_count?: number | null;
	/** How many checks warned. */
	warning_count?: number | null;
	/** The measurements, or `null` if they couldn't be computed. */
	metrics?: MeshyPrintAnalyzeOutputMetrics | null;
	intended_print?: MeshyPrintIntendedPrint | null;
	thin_walls?: MeshyPrintAnalyzeOutputThinWalls | null;
	/** When the model was evaluated, in Unix milliseconds, or `null` if unknown. For a result Meshy already had, the time of that earlier evaluation. */
	evaluated_at?: number | null;
};

/** The wall-thickness reading at the requested print size. */
export type MeshyPrintAnalyzeOutputThinWalls = {
	/** The share of the surface thinner than `wall_thickness_mm`, from 0 to 1, or `null` if it couldn't be measured. */
	thin_area_ratio?: number | null;
	/** `true` if any spot is thinner, even a sharp corner on a model that prints fine, so go by `status`. `null` if it couldn't be measured. */
	has_thin_walls?: boolean | null;
	/** `healthy` up to a ratio of 0.05, `error` above it, `unknown` if it couldn't be measured. */
	status?: string | null;
};

/** An Analyze Printability task (`type` is `print-analyze`). */
export type MeshyPrintAnalyzeTask = MeshyTaskBase & {
	type?: 'print-analyze' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyPrintAnalyzeOutput | null;
};

/** The print Meshy checked, in millimeters: the one the request described, or the default. Every key is always present, `null` where the value isn't known yet. It describes a measurement, not a change: the model keeps its size. */
export type MeshyPrintIntendedPrint = {
	/** The printer type the request named or implied. */
	printer_type?: string | null;
	/** The print height you asked for, or `null` when you sized it by its longest side. */
	height_mm?: number | null;
	/** The print's longest side. When you sized it by height, `null` until the model has been measured. */
	longest_side_mm?: number | null;
	/** The thinnest wall that prints on `printer_type`. Set by Meshy, never by the request. */
	wall_thickness_mm?: number | null;
	/** The print's `[width, depth, height]` in millimeters, or `null` until the model has been measured and for inputs other than GLB. */
	dimensions_mm?: Array<number> | null;
};

/** A Multi-Color Print task (`type` is `print-multi-color`). */
export type MeshyPrintMultiColorTask = MeshyTaskBase & {
	type?: 'print-multi-color' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyModelOnlyOutput | null;
};

/** The `output` of a Repair Printability task. */
export type MeshyPrintRepairOutput = {
	model_urls?: MeshyModelURLs | null;
	/** A PNG preview of the repaired model with a transparent background, or `null` if none was rendered. */
	thumbnail_url?: string | null;
	/** What the thin-wall check found and did, or `null` for a task created on v1 without a printer type or print size. */
	print_repair_report?: MeshyPrintRepairOutputReport | null;
};

/** The before and after record of a size-aware print repair. */
export type MeshyPrintRepairOutputReport = {
	/** Which repair ran: `thin_wall` when the input measured thin enough to rebuild its walls, `topology` when only the geometry was repaired, or `topology_unmeasured` when the thin walls couldn't be measured. */
	route?: string | null;
	/** Only on the `thin_wall` route. `false` when thickening changed nothing. */
	applied?: boolean | null;
	/** Only on the `thin_wall` route. The face count before the repair. */
	faces_before?: number | null;
	/** Only on the `thin_wall` route. The face count after the repair. */
	faces_after?: number | null;
	/** The share of the input's surface thinner than the wall limit. Absent when it couldn't be measured. */
	thin_area_ratio_before?: number | null;
	/** The same share on the repaired model. Absent when it couldn't be measured. */
	thin_area_ratio_after?: number | null;
};

/** A Repair Printability task (`type` is `print-repair`). It has one more top-level field, `intended_print`. */
export type MeshyPrintRepairTask = MeshyTaskBase & {
	type?: 'print-repair' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyPrintRepairOutput | null;
	/** The print Meshy checks, present from the create response on and in every status. Absent only on a task created on v1 without a printer type or print size. */
	intended_print?: MeshyPrintIntendedPrint | null;
};

/** The `output` of an Auto Split task. */
export type MeshyPrintSplitOutput = {
	model_urls?: MeshyModelURLs | null;
	/** A preview in the requested `layout`, showing the texture when the parts kept it and each part in its own color otherwise, or `null` if none was rendered. */
	thumbnail_url?: string | null;
	/** The texture maps all the parts share, as one item. Present only when `keep_texture` was `true` and the input model is textured; absent otherwise. A textured `obj` also gets an `mtl` key in `model_urls`. */
	texture_urls?: MeshyTextureURLs | null;
	/** How many printable parts the model was split into, or `null` if unknown. */
	part_count?: number | null;
};

/** An Auto Split task (`type` is `print-split`). It can carry one more top-level field, `prompt_ignored`. */
export type MeshyPrintSplitTask = MeshyTaskBase & {
	type?: 'print-split' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyPrintSplitOutput | null;
	/** Present, and `true`, when the prompt named no parts and Meshy split the model into the parts it identified instead. Known at create time, so it is reported from the create response on and in every status. Absent otherwise. */
	prompt_ignored?: boolean | null;
};

/** The `output` of a Relief task. */
export type MeshyReliefOutput = {
	/** The relief model, one key per format in `target_formats`; an `obj` comes with an `mtl`. The GLB is in meters and the STL binary in millimeters, Z up. The files can be large; `mesh_resolution` lists typical sizes. `{}` for a task created with `should_generate_model` `false`. */
	model_urls?: MeshyModelURLs | null;
	/** The depth map the relief is built from, as a 16-bit grayscale PNG, or `null` if there is none. Brighter is higher; the values are relative heights for this image, not millimeters. The file is about 1 to 2 MB. */
	depth_map_url?: string | null;
	/** A preview image of the relief model, or `null` if none was rendered, as for a task created with `should_generate_model` `false`. */
	thumbnail_url?: string | null;
	/** The texture of a colored model, one item with its `base_color` map. Present only with `color_mapping` `true`. */
	texture_urls?: MeshyTextureURLs | null;
};

/** A Relief task (`type` is `relief`). */
export type MeshyReliefTask = MeshyTaskBase & {
	type?: 'relief' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyReliefOutput | null;
};

/** A Remesh task (`type` is `remesh`). */
export type MeshyRemeshTask = MeshyTaskBase & {
	type?: 'remesh' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyModel3DOutput | null;
};

/** A Resize task (`type` is `resize`). */
export type MeshyResizeTask = MeshyTaskBase & {
	type?: 'resize' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyMeshOutput | null;
};

/** A Retexture task (`type` is `retexture`). */
export type MeshyRetextureTask = MeshyTaskBase & {
	type?: 'retexture' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyModel3DOutput | null;
};

/** The `output` of a Rigging task. It has no preview image or texture links. */
export type MeshyRigOutput = {
	/** The rigged character as a GLB file. */
	rigged_character_glb_url?: string | null;
	/** The rigged character as an FBX file. */
	rigged_character_fbx_url?: string | null;
	/** Walking and running clips of the rigged character, or `null` if none were made. */
	basic_animations?: MeshyRigOutputBasicAnimations | null;
};

/** Walking and running clips made by rigging. Each link is `null` if that file wasn't produced. */
export type MeshyRigOutputBasicAnimations = {
	/** The walking animation with the character's mesh, as GLB. */
	walking_glb_url?: string | null;
	/** The walking animation with the character's mesh, as FBX. */
	walking_fbx_url?: string | null;
	/** The walking animation, skeleton only, as GLB. */
	walking_armature_glb_url?: string | null;
	/** The running animation with the character's mesh, as GLB. */
	running_glb_url?: string | null;
	/** The running animation with the character's mesh, as FBX. */
	running_fbx_url?: string | null;
	/** The running animation, skeleton only, as GLB. */
	running_armature_glb_url?: string | null;
};

/** A Rigging task (`type` is `rig`). */
export type MeshyRigTask = MeshyTaskBase & {
	type?: 'rig' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyRigOutput | null;
};

/** The output of a succeeded Rigging Check task: whether Meshy can rig and animate the model, and why not. */
export type MeshyRiggingCheckOutput = {
	/** `true` when the model has one character, a humanoid or a four-legged animal, standing (a four-legged animal on all four legs), with its limbs clear of the body, on no base, facing the front, with at most 380,000 triangles (a quad counts as 2). */
	riggable?: boolean | null;
	/** The kind of character the model is, even when `riggable` is false. `biped` and `quadruped` are the values rigging.create takes as `animation_type`; Rigging doesn't support `other`. */
	animation_type?: string | null;
	/** Whether animations.create can animate the model after you rig it. Never true when `riggable` is false. */
	animatable?: boolean | null;
	/** Why `riggable` or `animatable` is false, in a fixed order. Empty when both are true. */
	reasons?: Array<MeshyRiggingCheckReason> | null;
};

/** One reason the model doesn't fit. */
export type MeshyRiggingCheckReason = {
	/** What's wrong, for code to act on: `not_a_character`, `unsupported_body_type`, `multiple_subjects`, `has_base`, `not_standing`, `limbs_not_separated`, `facing_away`, or `too_many_faces`. Meshy may add codes, so treat an unknown code as a reason the model doesn't fit. */
	code?: string | null;
	/** The same reason as a sentence for a person, with how to fix the model. For `too_many_faces` it gives the triangle count and the Remesh settings to use. The wording can change. */
	message?: string | null;
};

/** A Rigging Check task (`type` is `rig-check`). It fails with `task_error.code` `moderation_blocked` when content moderation blocks the model's preview image, and with `task_error.type` `service_unavailable` when Meshy couldn't check the model. Meshy refunds the credit of a failed task. */
export type MeshyRiggingCheckTask = MeshyTaskBase & {
	type?: 'rig-check' | null;
	/** The answer, or `null` until the task succeeds. */
	output?: MeshyRiggingCheckOutput | null;
};

/** A task object of any type. `type` selects the shape of `output`. */
export type MeshyTask =
	| MeshyTextTo3DTask
	| MeshyImageTo3DTask
	| MeshyMultiImageTo3DTask
	| MeshyRetextureTask
	| MeshyRemeshTask
	| MeshyConvertTask
	| MeshyResizeTask
	| MeshyUVUnwrapTask
	| MeshyModelEditTask
	| MeshyRigTask
	| MeshyAnimateTask
	| MeshyTextToMotionTask
	| MeshyVideoToMotionTask
	| MeshyTextToImageTask
	| MeshyImageToImageTask
	| MeshyPrintMultiColorTask
	| MeshyPrintRepairTask
	| MeshyPrintAnalyzeTask
	| MeshyPrintSplitTask
	| MeshyRiggingCheckTask
	| MeshyReliefTask;

/** The fields every task object has, whatever its type. Every key is always present: a value that doesn't exist yet is `null`, never `0` or `""`, and arrays are never `null`. Only `input` and `output` depend on `type`. New fields can appear at any time, so ignore fields you don't use. */
export type MeshyTaskBase = {
	/** The task ID. */
	id?: string | null;
	type?: MeshyTaskType | null;
	status?: MeshyTaskStatus | null;
	/** How much of the work is done, from 0 to 100. `100` once the task succeeds. */
	progress?: number | null;
	/** When the task was created, in Unix milliseconds. */
	created_at?: number | null;
	/** When a worker started the task, in Unix milliseconds. `null` until then. */
	started_at?: number | null;
	/** When the task reached a final status, in Unix milliseconds. `null` until then. */
	finished_at?: number | null;
	/** When the links in `output` stop working, in Unix milliseconds: 3 days after `finished_at`. `null` until the task succeeds. Always `null` for the three Text to 3D types, and for Enterprise plans, which keep files indefinitely. */
	expires_at?: number | null;
	/** While the task is `PENDING`, its position in the queue: `1` means it starts next. `0` once it has left the queue, and always `0` in list results. */
	preceding_tasks?: number | null;
	/** Credits charged for the task, after any refund. `0` for a failed task. `null` if the charge couldn't be read; get the task again. */
	consumed_credits?: number | null;
	/** Why the task failed. `null` unless `status` is `FAILED`. */
	task_error?: MeshyTaskError | null;
	/** The echo of the create request: the parameters you sent, as you sent them. Defaults you left out aren't filled in, and keys the endpoint doesn't accept are left out. An image or model sent as a data URI comes back as a short-lived link to Meshy's stored copy, or shortened to… */
	input?: Record<string, MeshyJsonValue> | null;
	/** The results, shaped by `type`. `null` until the task succeeds. */
	output?: Record<string, MeshyJsonValue> | null;
};

/** Why a task failed. A failed task always has all four keys; for every other status the task's `task_error` is `null`. */
export type MeshyTaskError = {
	/** The error category, never `null`. Branch on it to decide whether to retry: fix the input for `invalid_input`, create the task again for the others. */
	type?: string | null;
	/** A specific, documented problem you can act on, or `null` for errors with no public code (every `service_unavailable` error, most `server_error` errors, and some `invalid_input` errors). Documented codes: `image_too_complex`, `model_missing_uv`, `model_insufficient_uv`, `model_missing_texture`,… */
	code?: string | null;
	/** A description you can show to people. Don't branch on it; the wording can change. */
	message?: string | null;
	/** A link to the code's entry in the error reference, for example `https://docs.meshy.ai/en/api/v2/errors#timeout`. `null` when `code` is `null`. */
	doc_url?: string | null;
};

/** One page of tasks. */
export type MeshyTaskList = {
	/** The tasks on this page. Empty, never `null`, when there are none. */
	data?: Array<MeshyTask> | null;
	/** `true` if there's another page. Request it with `page_num` plus one. */
	has_more?: boolean | null;
};

/** Where the task is. `SUCCEEDED`, `FAILED` and `CANCELED` are final and never change. No v2 task type uses `CANCELED` today, but treat it as final. */
export type MeshyTaskStatus = string;

/** The kind of task, set by the endpoint that created it. Text to 3D has three: `text-to-3d-preview`, `text-to-3d-refine`, and `text-to-3d` for a one-call task. The `type` filter of tasks.list and the `endpoints` filter of usage.listTasks take the same values. */
export type MeshyTaskType = string;

/** The `202` body of textTo3d.create: the Text to 3D task object plus `result`. */
export type MeshyTextTo3DCreated = MeshyTextTo3DTask & {
	/** The task ID, the same as `id`. Kept for clients written before v2. */
	result?: string | null;
};

/** The `output` of a Text to 3D task (`text-to-3d-preview`, `text-to-3d-refine` or `text-to-3d`). */
export type MeshyTextTo3DOutput = {
	model_urls?: MeshyModelURLs | null;
	/** A preview image of the model, or `null` if none was rendered. */
	thumbnail_url?: string | null;
	/** The preview with a transparent background, or `null` unless the request asked for it. */
	alpha_thumbnail_url?: string | null;
	texture_urls?: MeshyTextureURLs | null;
	/** The low-poly model. Present only when the request sent `add_low_poly: true` on a one-call or preview task and the task is `SUCCEEDED`, and then always an object; read its `status`. Absent after the low-poly model is deleted on its own. */
	low_poly?: MeshyLowPoly | null;
};

/** A Text to 3D task. `type` is `text-to-3d-preview` or `text-to-3d-refine` for the two-step flow, or `text-to-3d` for a one-call task. */
export type MeshyTextTo3DTask = MeshyTaskBase & {
	type?: 'text-to-3d' | 'text-to-3d-preview' | 'text-to-3d-refine' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyTextTo3DOutput | null;
};

/** A Text to Image task (`type` is `text-to-image`), single image or multi-view. */
export type MeshyTextToImageTask = MeshyTaskBase & {
	type?: 'text-to-image' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyImageGenOutput | null;
};

/** The `output` of a Text to Motion task. */
export type MeshyTextToMotionOutput = {
	/** The motion clip, as an FBX file for `prime` or a BVH file for `swift`. */
	motion_url?: string | null;
	/** The clip's file format. */
	motion_format?: string | null;
	/** The clip length, in milliseconds. */
	duration_ms?: number | null;
	/** The mode the clip was made with. */
	mode?: string | null;
};

/** A Text to Motion task (`type` is `text-to-motion`). */
export type MeshyTextToMotionTask = MeshyTaskBase & {
	type?: 'text-to-motion' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyTextToMotionOutput | null;
};

/** One item per texture set. Never `null` once the task has succeeded; empty for an untextured result. Each item has all six maps, and a map the task didn't produce is `null`. */
export type MeshyTextureURLs = Array<{
	base_color?: string | null;
	metallic?: string | null;
	roughness?: string | null;
	normal?: string | null;
	metallic_roughness?: string | null;
	emission?: string | null;
}>;

/** Previews of the model from four sides. A view that failed to render is left out. */
export type MeshyThumbnailURLs = {
	front?: string | null;
	right?: string | null;
	back?: string | null;
	left?: string | null;
};

/** A UV Unwrap task (`type` is `uv-unwrap`). */
export type MeshyUVUnwrapTask = MeshyTaskBase & {
	type?: 'uv-unwrap' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyModelWithThumbnailOutput | null;
};

/** One page of usage records. */
export type MeshyUsageList = {
	/** The usage records on this page. Empty, never `null`, when there are none. */
	data?: Array<MeshyUsageRecord> | null;
	/** `true` when there's another page. There's no total count. */
	has_more?: boolean | null;
};

/** One finished API task and the credits it used. Metadata only, with no file links. */
export type MeshyUsageRecord = {
	/** The task's ID. A task you created can be read with tasks.get until it's deleted or expires; a teammate's task returns `404` there. */
	task_id?: string | null;
	/** The task's type, such as `image-to-3d`, `rig` or `print-repair` (see `TaskType`). Text to 3D tasks show `text-to-3d-preview`, `text-to-3d-refine` or `text-to-3d`. Older records can carry names of retired endpoints, which the `endpoints` filter doesn't accept. `null` for a `web` or `agent` record. */
	endpoint?: string | null;
	/** How the task finished. */
	status?: string | null;
	/** When the task was created, in Unix milliseconds. */
	created_at?: number | null;
	/** When the task finished, in Unix milliseconds. `null` if the task has no finish time. */
	finished_at?: number | null;
	/** Credits the task used, after refunds. `0` for a failed task and for free tasks such as Analyze Printability. */
	consumed_credits?: number | null;
	/** The name of the API key that ran the task, or `Meshy CLI` for a task run with a Meshy CLI login. `null` when the task was never charged, when the key has been deleted, when the task ran through another app's login, or when the record's `source` is `web` or `agent`. */
	api_key_name?: string | null;
	/** The last four characters of that API key, to tell keys with the same name apart. `null` whenever `api_key_name` is `null`, and for Meshy CLI logins. */
	api_key_suffix?: string | null;
	/** The tags sent in the `X-Meshy-Metadata` header when the task was created. `{}` if none. */
	metadata?: Record<string, string> | null;
	/** Where the task came from. */
	source?: string | null;
	/** The member who ran the task. For an API task, the API key's owner; a team API key counts as the team owner's. */
	user?: {
		/** The member's email. */
		email?: string | null;
	} | null;
	/** The kind of task, named as on the web app's usage page, such as `Image to 3D`. */
	task_type?: string | null;
};

/** The `output` of a Video to Motion task. */
export type MeshyVideoToMotionOutput = {
	/** The motion clip, as a GLB file at 30 frames per second. */
	motion_url?: string | null;
	/** The clip's file format. */
	motion_format?: string | null;
	/** The clip length, in milliseconds. It's the length of the video, as measured when the task was created. */
	duration_ms?: number | null;
};

/** A Video to Motion task (`type` is `video-to-motion`). */
export type MeshyVideoToMotionTask = MeshyTaskBase & {
	type?: 'video-to-motion' | null;
	/** The results, or `null` until the task succeeds. */
	output?: MeshyVideoToMotionOutput | null;
};

export type MeshyOperationInputs = {
	'animations.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` Rigging task of yours. An unknown rig returns 404 (code `input_task_not_found`); a rig that hasn't succeeded returns 400 (code `input_task_not_ready`), and another task type returns 400 (code `input_task_unsupported`). */
		rig_task_id: string;
		/** One animation from the library, by its `action_id` (see animations.listLibrary). An ID that isn't in the library returns 400. The animation's `rig_type` must match the rig; another returns 400. A few library animations can't be applied to some `biped` rigs; those return 400 `This animation is no… */
		action_id?: number | null;
		/** Two to ten library animations, by `action_id`, with no repeats. They're joined into one file, in the order you send them, and each clip in it is named by the animation's `key`, such as `Big_Wave_Hello`. One ID works like `action_id`. Each animation's `rig_type` must match the rig; another… */
		action_ids?: Array<number>;
		/** A `SUCCEEDED` Text to Motion or Video to Motion task of yours, to play its clip on the character. The rig must be a `biped`. Use it within 3 days of the motion task finishing: after that its clip is deleted, like other task files, and this returns 404. Enterprise accounts keep their files. */
		motion_task_id?: string;
		/** One extra file to make from the animation's FBX, returned in the matching `output` field. With `motion_task_id`, the clip may come back as GLB only; then a `post_process` operation fails the task, and its credits are refunded. */
		post_process?: {
			/** `change_fps` makes an FBX at another frame rate (`output.processed_animation_fps_fbx_url`), `fbx2usdz` a USDZ file (`output.processed_usdz_url`), and `extract_armature` an FBX with the skeleton only (`output.processed_armature_fbx_url`). Without it, no extra file is made. */
			operation_type?: 'change_fps' | 'fbx2usdz' | 'extract_armature';
			/** The frame rate for `change_fps`. */
			fps?: 24 | 25 | 30 | 60;
		} | null;
	};
	'animations.listLibrary': {
		/** Animations whose `name` or `key` contains this text, ignoring case. */
		search?: string;
		/** Animations in this category, an exact match, such as `DailyActions`, `WalkAndRun`, `Fighting`, `BodyMovements` or `Dancing`. An unknown category returns an empty list. */
		category?: string;
		/** Animations in this subcategory, an exact match, such as `Walking` or `Interacting`. Works without `category`. */
		sub_category?: string;
		/** Only these animations: up to 200 comma-separated integer IDs, such as `28,92`. Unknown IDs are left out of the response. More than 200 items, or an item that isn't an integer, returns `400`. */
		action_ids?: string;
	};
	'balance.get': Record<string, never>;
	'convert.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, that produced a 3D model, such as Text to 3D, Image to 3D, Remesh, Resize or Retexture. A task with quad topology (such as a `quad` remesh) keeps its quads in OBJ, FBX and Blend; other formats are triangles. Required unless `model_url` is sent.… */
		input_task_id?: string;
		/** The model to convert, as a public http(s) URL or a data URI. Supported formats: `.glb`, `.gltf`, `.obj`, `.fbx` and `.stl`, up to 400 MB from a URL or 100 MB as a `data:` URI. A data URI must hold a GLB or glTF file (`data:model/gltf-binary;base64,...`). A GLB, glTF, FBX, or OBJ file over 100 MB… */
		model_url?: string;
		/** The formats to produce, at least one. Every format keeps the size of the model it's converted from, except that STL and 3MF files of a model Meshy generated are scaled down to at most 150 mm on the longest side. Uploaded models, and models you resized with `resize_height` or… */
		target_formats: Array<
			'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | 'blend' | '3mf'
		>;
	};
	'imageTo3d.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** The image to turn into a model, as a public http(s) URL or a data URI (`data:image/png;base64,...`). JPEG, PNG, or WebP, up to 20 MB and at least 32 pixels on each side and at most 178,956,970 pixels (width x height). Required unless you send `input_task_id`. */
		image_url?: string;
		/** A `SUCCEEDED` Text to Image or Image to Image task of yours, created with the API, that produced exactly one image. Its image is used as the input. Multi-view image tasks return `400` here; use them with Multi-Image to 3D. An ID that doesn't match a task of yours returns `404`. Required unless… */
		input_task_id?: string;
		/** Pick the model from what the user is making. See the "Choose by project" table at https://docs.meshy.ai/api/v2/models.md. For a game asset, a character to rig, or a face-count budget, send `meshy-t2.5` (or `meshy-t2`) with `target_polycount`. The model to use. It's the only model setting on v2.… */
		ai_model?:
			| 'latest'
			| 'meshy-standard-latest'
			| 'meshy-7.5'
			| 'meshy-7.1'
			| 'meshy-6'
			| 'meshy-6-lite'
			| 'meshy-t2.5'
			| 'meshy-t2'
			| 'meshy-t3-preview'
			| 'meshy-smart-topology-latest'
			| null;
		/** Geometry detail. `2k` adds the Ultra pass, and `4k` adds a super-resolution pass after it. Both need `meshy-7.5`, `meshy-7.1` or `latest`; with another model they return `400`. */
		geometry_resolution?: 'standard' | '2k' | '4k' | null;
		/** Whether to generate textures. `false` returns an untextured mesh, and `texture_model` and the other texture fields are ignored. */
		should_texture?: boolean;
		/** The model that textures the 3D model, in the same task. Required unless `should_texture` is `false`: a textured request without it returns `400` (`parameter_missing`). Every `ai_model` takes each value, except `meshy-n1` on a `meshy-t3-preview` quad mesh. `meshy-7` makes PBR maps and textures up… */
		texture_model?: 'meshy-7' | 'meshy-n1' | 'meshy-6-lite';
		/** Also generate metallic, roughness, and normal maps. `true` with `texture_model: meshy-n1` returns `400`. */
		enable_pbr?: boolean;
		/** Base color texture size. `4k` and `8k` need `texture_model: meshy-7`, and return `400` with `meshy-n1` or `meshy-6-lite`. `8k` with `topology: quad` needs `should_remesh: true` or `meshy-t3-preview`, or it returns `400`. */
		texture_resolution?: '2k' | '4k' | '8k' | null;
		/** Text that guides the texture, up to 800 characters. Send either `texture_prompt` or `texture_image_url`, not both: sending both returns `400`. Returns `400` with `texture_model: meshy-n1`. */
		texture_prompt?: string;
		/** An image that guides the texture, as a public http(s) URL or a data URI, in the same formats and sizes as `image_url`. Used only when `should_texture` is true. With `texture_model` `meshy-n1`, it's the front view to texture from (the input image when you leave it out). */
		texture_image_url?: string;
		/** The files to produce. Only these formats are generated. Leaving it out, or sending `null` or an empty list, gives `["glb"]`. STL and 3MF files are scaled down to at most 150 mm on the longest side; a smaller model keeps its size. A quad mesh keeps its quads in OBJ and FBX; GLB, STL, USDZ and 3MF… */
		target_formats?: Array<
			'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | '3mf'
		> | null;
		/** Whether to remesh the model after generation. The default is `true` with `meshy-6-lite` and `false` with every other model. Ignored with Smart Topology models. */
		should_remesh?: boolean | null;
		/** Mesh topology of the remeshed model, or of the `meshy-t3-preview` mesh. Defaults to `quad` with `meshy-t3-preview` and `triangle` with every other model. `meshy-t2.5`, `meshy-t2` and `meshy-smart-topology-latest` make triangles only, so `quad` with them returns `400`. A quad mesh with… */
		topology?: 'triangle' | 'quad';
		/** Adaptive face count, from `1` (ultra) to `4` (low). Replaces `target_polycount` when set. Ignored with Smart Topology models. */
		decimation_mode?: 1 | 2 | 3 | 4;
		/** Also keep the GLB from before the remesh, as `output.model_urls.pre_remeshed_glb`. Needs `should_remesh: true`. Ignored with Smart Topology models. */
		save_pre_remeshed_model?: boolean;
		/** For a game asset at a set face count, use a Smart Topology model (`meshy-t2.5` or `meshy-t2`) instead of a remesh of a standard model. Target face count. With a remesh: 100 to 300,000, default 30,000. With `meshy-t2.5` or `meshy-smart-topology-latest`: 100 to 30,000, default 15,000. With… */
		target_polycount?: number | null;
		/** Let Meshy choose the face count from the input image, within the model's range. Only with `meshy-t2.5`, `meshy-smart-topology-latest` or `meshy-t3-preview` (a count of quads with `topology: quad`); any other `ai_model`, or `target_polycount` as well, returns `400` (`parameters_conflict`).… */
		auto_polycount?: boolean | null;
		/** Generate a character in a pose. Leave it out for no pose. */
		pose_mode?: 'a-pose' | 't-pose';
		/** Clean up the input image first. Set it to `false` to keep the image exactly as it is. Ignored with `meshy-6-lite` and Smart Topology models. */
		image_enhancement?: boolean | null;
		/** Remove highlights and shadows from the base color texture. Ignored, because the texture models that `texture_model` takes don't use it. */
		remove_lighting?: boolean | null;
		/** Screen the input image, `texture_image_url`, and `texture_prompt` for harmful content before generating. Flagged content returns `400`. */
		moderation?: boolean;
		/** Estimate the object's real-world height and scale the model to it. */
		auto_size?: boolean;
		/** Where the origin goes when `auto_size` is true. */
		origin_at?: 'bottom' | 'center';
		/** Also render front, right, back, and left previews, as `output.thumbnail_urls`. Adds about 5 seconds. */
		multi_view_thumbnails?: boolean;
		/** The width and height, in pixels, of the task's preview images: `512` or `1024`. It applies to `output.thumbnail_url` and to any optional preview you request. Any other value returns `400`. */
		thumbnail_resolution?: 512 | 1024;
		/** Also make a low-poly model of the result, returned in `output.low_poly`, for 10 more credits, which Meshy refunds if it can't make the low-poly model. Needs Meshy 7.5 (`meshy-7.5`, `latest` or `meshy-standard-latest`, or `ai_model` left out); another model returns 400 (`parameter_invalid_value`,… */
		add_low_poly?: boolean;
		/** How many faces the low-poly model keeps: `high` more, `low` fewer. Defaults to `low`. Neither sets an exact face count. Sending it without `add_low_poly: true` returns 400 (`parameters_conflict`). */
		low_poly_detail?: 'high' | 'low';
		/** File formats of the low-poly model. `glb` is always included, and repeated values count once. The task succeeds only after every low-poly file is ready, so `fbx` and `usdz` can make it finish later, sometimes by a minute or more. Sending a non-empty list without `add_low_poly: true` returns 400… */
		low_poly_target_formats?: Array<'glb' | 'fbx' | 'usdz'>;
	};
	'imageToImage.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** One to five images to work from, used in order. Each must be a JPEG, PNG or WebP file (read from the content, not the extension) of up to 20 MB (20,000,000 bytes), at least 32 pixels on each side. An image that can't be downloaded or isn't supported returns `400` (code `input_download_failed` or… */
		reference_image_urls?: Array<string>;
		/** A SUCCEEDED Text to Image or Image to Image task of yours, created with the API, whose images become the references. Every image it produced is used: one, or up to three for a multi-view task. A task that isn't yours or was deleted returns `404` (code `input_task_not_found`), and one past its… */
		input_task_id?: string;
		/** The image model. `nano-banana-2-1` costs 4 credits per request. `nano-banana-pro` needs a Pro plan or higher (`402` otherwise). `gpt-image-2` is OpenAI GPT Image 2; `gpt-image-2-5-flare` and `gpt-image-2-5-sunburst` are OpenAI GPT Image 2.5; `gpt-image-2-6-flare` and `gpt-image-2-6-sunburst` are… */
		ai_model:
			| 'nano-banana'
			| 'nano-banana-2'
			| 'nano-banana-2-lite'
			| 'nano-banana-2-1'
			| 'nano-banana-pro'
			| 'gpt-image-2'
			| 'gpt-image-2-5-flare'
			| 'gpt-image-2-5-sunburst'
			| 'gpt-image-2-6-flare'
			| 'gpt-image-2-6-sunburst';
		/** What to make from the reference images, such as `turn it into a clay figurine`. A prompt of only whitespace returns `400`. */
		prompt: string;
		/** The image's shape. The `nano-banana` models take `1:1`, `16:9`, `9:16`, `4:3` and `3:4`; `3:2` and `2:3` return `400` for them. The GPT Image models take all seven. Can't be sent with `generate_multi_view: true` (`400`). The result doesn't follow the shape of the reference images, so set this to… */
		aspect_ratio?: '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '3:2' | '2:3';
		/** `transparent` removes the background and returns a transparent PNG; `opaque` returns the image with the background it was generated with. Multi-view images always have a transparent background: `opaque` with `generate_multi_view: true` returns `400` (`background cannot be opaque when… */
		background?: 'transparent' | 'opaque';
		/** Generate the subject from the front, the side and the back, returned as separate images with a transparent background in `output.image_urls`: usually three, fewer if the views can't all be separated (the task still succeeds). Leave `aspect_ratio` out when this is `true`, and don't send… */
		generate_multi_view?: boolean | null;
	};
	'modelEdit.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, whose GLB to edit: a Text to 3D preview task (`mode: preview`), an Image to 3D or Multi-Image to 3D task made with `should_texture: false` (`meshy-6` or a Meshy 7 model such as `meshy-7.1` or `latest`), a Remesh task made with `input_task_id`… */
		input_task_id?: string;
		/** The model to edit, as a public http(s) URL whose path ends in `.glb`, or a data URI (`data:model/gltf-binary;base64,...`), up to 400 MB from a URL or 100 MB as a `data:` URI. It must be untextured, watertight, at most 4,000,000 faces and not Draco-compressed; otherwise `400`… */
		model_url?: string;
		/** The change to make, in one sentence, describing a change of shape such as adding, removing, enlarging or reshaping a part. Over 600 characters returns `400` (`request_invalid`). To change color or material, use Retexture. */
		prompt: string;
		/** The faces to edit, as indices of the GLB's triangles, numbered in this order: the default scene's nodes depth first (a node's own mesh before its children), each `TRIANGLES` primitive in order, its triangles as its index buffer stores them (without an index buffer, every three vertices in… */
		selection_face_indices?: Array<number>;
		/** Up to 5 images of what the change should look like, each a public http(s) URL or a data URI (`data:image/png;base64,...`) of a PNG, JPEG or WebP image of at most 20 MB. More than 5 returns `400` (`request_invalid`). */
		reference_image_urls?: Array<string>;
	};
	'multiImageTo3d.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** One to four images of the same object, each a public http(s) URL or a data URI (`data:image/png;base64,...`). JPEG, PNG, or WebP, each up to 20 MB and at least 32 pixels on each side and at most 178,956,970 pixels (width x height). Required unless you send `input_task_id`. */
		image_urls?: Array<string>;
		/** A `SUCCEEDED` Text to Image or Image to Image task of yours, created with the API, including multi-view ones. Its images, one to four, are used as the input. An ID that doesn't match a task of yours returns `404`. Required unless you send `image_urls`. */
		input_task_id?: string;
		/** Pick the model from what the user is making. See the "Choose by project" table at https://docs.meshy.ai/api/v2/models.md. The model to use: `latest` (Meshy 7.5), `meshy-7.5`, `meshy-7.1`, `meshy-6`, `meshy-6-lite`, or `meshy-standard-latest`, which works like `latest`. Smart Topology models… */
		ai_model?:
			| 'latest'
			| 'meshy-standard-latest'
			| 'meshy-7.5'
			| 'meshy-7.1'
			| 'meshy-6'
			| 'meshy-6-lite';
		/** Geometry detail. `2k` adds the Ultra pass, and `4k` adds a super-resolution pass after it. `2k` needs `meshy-7.5`, `meshy-7.1` or `latest`. `4k` needs `meshy-7.5` or `latest`. With another model they return `400`. */
		geometry_resolution?: 'standard' | '2k' | '4k' | null;
		/** Whether to generate textures. `false` returns an untextured mesh, and `texture_model` and the other texture fields are ignored. */
		should_texture?: boolean;
		/** The model that textures the 3D model, in the same task. Required unless `should_texture` is `false`: a textured request without it returns `400` (`parameter_missing`). Every `ai_model` takes both values, and any other value returns `400`. `meshy-7` makes PBR maps and textures up to 8K.… */
		texture_model?: 'meshy-7' | 'meshy-n1';
		/** Also generate metallic, roughness, and normal maps. `true` with `texture_model: meshy-n1` returns `400`. */
		enable_pbr?: boolean;
		/** Base color texture size. `4k` and `8k` need `texture_model: meshy-7`, and return `400` with `meshy-n1`. `8k` with `topology: quad` needs `should_remesh: true`, or it returns `400`. */
		texture_resolution?: '2k' | '4k' | '8k' | null;
		/** Text that guides the texture, up to 800 characters. Sending it with `texture_image_url` or `texture_image_urls`, or with `texture_model` `meshy-n1`, returns `400`. */
		texture_prompt?: string;
		/** One image that guides the texture, as a public http(s) URL or a data URI, in the same formats and sizes as `image_urls`. Used only when `should_texture` is true. Sending it with `texture_prompt` or `texture_image_urls` returns `400`. */
		texture_image_url?: string;
		/** One to four images of the object that guide the texture, in the same formats and sizes as `image_urls`. They can differ from `image_urls`. The first image is the main reference. An empty list, or sending it with `texture_prompt` or `texture_image_url`, returns `400`. */
		texture_image_urls?: Array<string>;
		/** The files to produce. Only these formats are generated. Leaving it out, or sending `null` or an empty list, gives `["glb"]`. STL and 3MF files are scaled down to at most 150 mm on the longest side; a smaller model keeps its size. */
		target_formats?: Array<
			'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | '3mf'
		> | null;
		/** Whether to remesh the model after generation. The default is `true` with `meshy-6-lite` and `false` with every other model. */
		should_remesh?: boolean | null;
		/** Mesh topology of the remeshed model. */
		topology?: 'triangle' | 'quad';
		/** The face count to aim for when remeshing, from 100 to 300,000. */
		target_polycount?: number;
		/** Adaptive face count, from `1` (ultra) to `4` (low). Replaces `target_polycount` when set. */
		decimation_mode?: 1 | 2 | 3 | 4;
		/** Also keep the GLB from before the remesh, as `output.model_urls.pre_remeshed_glb`. Needs `should_remesh: true`. */
		save_pre_remeshed_model?: boolean;
		/** Generate a character in a pose. Leave it out for no pose. */
		pose_mode?: 'a-pose' | 't-pose';
		/** Clean up the input images first. Set it to `false` to keep the images exactly as they are. Ignored with `meshy-6-lite`. */
		image_enhancement?: boolean | null;
		/** Remove highlights and shadows from the base color texture. Ignored, because the texture models that `texture_model` takes don't use it. */
		remove_lighting?: boolean | null;
		/** Screen the input images, the texture images, and `texture_prompt` for harmful content before generating. Flagged content returns `400`. */
		moderation?: boolean;
		/** Estimate the object's real-world height and scale the model to it. */
		auto_size?: boolean;
		/** Where the origin goes when `auto_size` is true. */
		origin_at?: 'bottom' | 'center';
		/** Also render front, right, back, and left previews, as `output.thumbnail_urls`. Adds about 5 seconds. */
		multi_view_thumbnails?: boolean;
		/** The width and height, in pixels, of the task's preview images: `512` or `1024`. It applies to `output.thumbnail_url` and to any optional preview you request. Any other value returns `400`. */
		thumbnail_resolution?: 512 | 1024;
		/** Also make a low-poly model of the result, returned in `output.low_poly`, for 10 more credits, which Meshy refunds if it can't make the low-poly model. Needs Meshy 7.5 (`meshy-7.5`, `latest` or `meshy-standard-latest`, or `ai_model` left out); another model returns 400 (`parameter_invalid_value`,… */
		add_low_poly?: boolean;
		/** How many faces the low-poly model keeps: `high` more, `low` fewer. Defaults to `low`. Neither sets an exact face count. Sending it without `add_low_poly: true` returns 400 (`parameters_conflict`). */
		low_poly_detail?: 'high' | 'low';
		/** File formats of the low-poly model. `glb` is always included, and repeated values count once. The task succeeds only after every low-poly file is ready, so `fbx` and `usdz` can make it finish later, sometimes by a minute or more. Sending a non-empty list without `add_low_poly: true` returns 400… */
		low_poly_target_formats?: Array<'glb' | 'fbx' | 'usdz'>;
	};
	'print.analyze': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A SUCCEEDED task of yours, or a task in a workspace you belong to, made with Meshy 5.3 or a newer Meshy model, including Smart Topology. That covers Text to 3D, Image to 3D, Multi-Image to 3D and Retexture tasks, and Remesh tasks of those. A Repair Printability task works too. A task with no… */
		input_task_id?: string;
		/** The model to analyze, as a public URL whose path ends in `.glb`, `.stl`, `.obj`, `.fbx` or `.gltf`, or a base64 data URI of a GLB or glTF file (`data:model/gltf-binary;base64,...` or `data:model/gltf+json;base64,...`; any other data URI returns `400`), up to 400 MB from a URL, downloaded within… */
		model_url?: string;
		/** The printer, which sets the thinnest wall that prints: `fdm` (1.0 mm), `sla` (0.8 mm) or `full_color` (2.0 mm). Any other value returns `400` (`unknown printer type "<value>"`). */
		printer_type?: 'fdm' | 'sla' | 'full_color';
		/** The print's height in millimeters, rounded to a whole millimeter. Only GLB input has a known up direction (any `input_task_id`, or a `.glb` `model_url`); a height for another `model_url` format returns `400`, so use `intended_print_longest_side_mm` there. A height that puts the model's longest… */
		intended_print_height_mm?: number | null;
		/** The print's longest side in millimeters, rounded to a whole millimeter, for any input format. Send this or `intended_print_height_mm`, not both (`400`). */
		intended_print_longest_side_mm?: number | null;
	};
	'print.createMultiColor': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A SUCCEEDED task of yours, created with the API, that produced a 3D model, such as Text to 3D, Image to 3D, Retexture or Remesh. Multi-Color Print reads the task's GLB, which can have at most 8,000,000 faces. A task that isn't yours or doesn't exist returns `404` (code `input_task_not_found`); a… */
		input_task_id?: string;
		/** The model to print, as a public URL of a `.glb` or `.fbx` file, or a base64 data URI of a GLB file (`data:model/gltf-binary;base64,...`), up to 400 MB from a URL or 100 MB as a `data:` URI. An FBX file must be binary FBX 7.1 or newer at any size. An ASCII FBX file over 100 MB returns `400`, and… */
		model_url?: string;
		/** The most colors in the printed model. */
		max_colors?: number;
		/** How colors are placed on the model. `realistic` samples the texture for fine detail and makes a larger file; it needs one base color texture, with UVs, on every part of the model. `cartoon` makes flat, uniform color regions and a smaller file, and also works with vertex colors. */
		style?: 'realistic' | 'cartoon';
		/** How finely the texture is sampled onto the mesh. Higher values keep finer color detail and make a larger file. Only used with `realistic`. */
		max_depth?: number;
		/** The printer brand whose slicer preset is saved in the 3MF, so the file opens with a matching printer, filament and process profile. Each brand uses its default printer with a 0.4 mm nozzle. Left out, the 3MF carries the Bambu Lab preset. */
		printer_brand?:
			| 'bambu'
			| 'anycubic'
			| 'creality'
			| 'flashforge'
			| 'snapmaker'
			| 'elegoo'
			| 'prusa'
			| 'qidi'
			| 'ankermake';
	};
	'print.repair': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A SUCCEEDED task of yours, created with the API, that has a GLB model, such as Text to 3D, Image to 3D, Remesh or Retexture. An Analyze Printability task works too, if it analyzed a task or a `.glb` or `.obj` file; the repair uses that analysis's printer type and print size unless you send your… */
		input_task_id?: string;
		/** The model to repair, as a public URL of a `.glb`, `.stl`, `.obj`, `.fbx` or `.gltf` file, or a base64 data URI of a GLB or glTF file (`data:model/gltf-binary;base64,...`), up to 400 MB from a URL or 100 MB as a `data:` URI. A GLB, glTF, FBX, or OBJ file over 100 MB can have at most 10,000,000… */
		model_url?: string;
		/** The width and height, in pixels, of the task's preview images: `512` or `1024`. It applies to `output.thumbnail_url` and to any optional preview you request. Any other value returns `400`. */
		thumbnail_resolution?: 512 | 1024;
		/** The printer, which sets the thinnest wall that prints: `fdm` (1.0 mm), `sla` (0.8 mm) or `full_color` (2.0 mm). Any other value returns `400` (`unknown printer type "<value>"`). */
		printer_type?: 'fdm' | 'sla' | 'full_color';
		/** The print's height in millimeters, rounded to a whole millimeter. Only GLB input has a known up direction (any `input_task_id`, or a `.glb` `model_url`); a height for another `model_url` format returns `400`, so use `intended_print_longest_side_mm` there. A height that puts the input task's… */
		intended_print_height_mm?: number | null;
		/** The print's longest side in millimeters, rounded to a whole millimeter, for any input format. Send this or `intended_print_height_mm`, not both (`400`). */
		intended_print_longest_side_mm?: number | null;
	};
	'print.split': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A SUCCEEDED task of yours whose model to split: Image to 3D, Multi-Image to 3D, Text to 3D (a preview, refine, or one-call task), or a Retexture, Remesh, Convert or Resize of one of those. The model must be generated with Meshy 6 or Meshy 7, including `meshy-6-lite`. Smart Topology models return… */
		input_task_id: string;
		/** How to divide the model. `auto`: Meshy chooses the cuts. `by_parts`: cut into the parts you name in `prompt`, such as head, torso and legs. `by_color`: cut along the color regions you name in `prompt`; the regions come from the image the model was generated from, so the input must come from… */
		mode?: 'auto' | 'by_parts' | 'by_color';
		/** The parts to split into, in any language, such as `head, torso, left arm, right arm, legs`. Required when `mode` is `by_parts` or `by_color` (`400` if missing or blank); not used with `auto`, though the 600-character limit still applies. Name 1 to 10 parts. If the parts you name don't cover the… */
		prompt?: string;
		/** The formats to export, in addition to `glb`, which always comes back. Duplicates are dropped. In `3mf`, each part is its own object, ready for a slicer. `stl` can't hold separate objects, so it fuses the parts into one solid. An STL or 3MF file longer than 150 mm on its longest side is scaled… */
		target_formats?: Array<
			'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | 'blend' | '3mf'
		>;
		/** How the parts are arranged in every file and in the preview. `assembled`: the parts stay where they were in the model. `on_plate`: the parts are laid flat and spread out on a build plate, ready to slice; an `obj` file in this layout is Z-up, in millimeters, and also scaled to at most 150 mm on… */
		layout?: 'assembled' | 'on_plate';
		/** Whether to keep the input model's texture on the parts. `true` gives every part the input's texture and lists the maps in `output.texture_urls`; `glb`, `fbx`, `usdz` and `blend` hold it, an `obj` comes with an `mtl`, and `stl` and `3mf` hold geometry only. It takes about twice as long, and the… */
		keep_texture?: boolean;
		/** Add mortise-and-tenon connectors at each cut so the printed parts fit together. If Meshy can't place them, the split still succeeds without them, and the response doesn't say so. */
		connectors?: boolean;
		/** The connector's shape. Only used when `connectors` is `true`. */
		connector_type?: 'cube' | 'cylinder';
		/** The connector's size, as a fraction of the widest circle that fits in the cut face. Only used when `connectors` is `true`, but checked even when it is `false`. */
		connector_size?: number | null;
		/** How far the connector sticks out of the cut, in the model's own units (those of the `glb`). Only used when `connectors` is `true`, but checked even when it is `false`. */
		connector_height?: number | null;
	};
	'relief.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** The photo to turn into a relief, as a public http(s) URL or a data URI (`data:image/png;base64,...`). JPG, JPEG, PNG, or WebP, up to 20 MB and at least 32 x 32 pixels, with the longer side at most about 16 times the shorter side; any other image returns `400`. Transparent areas are filled with… */
		image_url: string;
		/** The relief style; it shapes the depth map and sets the default `carving_depth_mm`. `high`: deeper carving, for 3D-printed pieces. `low`: shallow carving, for laser engraving, CNC carving and thin plaques. Any other non-empty value returns `400`. */
		variant?: 'high' | 'low';
		/** Whether to build the relief model. `false` makes the depth map only, with `model_urls` `{}` and `thumbnail_url` `null`. The geometry parameters are still checked, but unused. It doesn't change the credit cost. */
		should_generate_model?: boolean;
		/** The length of the photo's longer side on the model, measured flat before any bend, in millimeters. With `remove_base`, the model can be smaller. */
		size_mm?: number;
		/** `emboss`: the nearer parts of the photo stand out. `engrave`: the depth is inverted, so the nearer parts are cut in. The depth map is the same in both modes. */
		carving_mode?: 'emboss' | 'engrave';
		/** How deep the relief is carved, in millimeters. Defaults to `6` for `high` and `3` for `low`. With `remove_base` `true`, `0` leaves an empty model; the task still succeeds and is charged. */
		carving_depth_mm?: number;
		/** Whether to cut away the background below `removal_threshold` and build no base plate. */
		remove_base?: boolean;
		/** The depth below which `remove_base` cuts the background away, where the depth map runs from `0` to `1`. Only used when `remove_base` is `true`, but checked even when it is `false`. A high value can cut away the whole relief and leave an empty model; the task still succeeds and is charged. */
		removal_threshold?: number;
		/** The thickness of the base plate, from `0.1` to `10` millimeters. Defaults to `1`, or `0` with `remove_base` `true`. With `remove_base` `true`, leave it out or send `0`; any other value returns `400`. */
		base_thickness_mm?: number;
		/** Whether to bend the relief. `off`: flat. `convex`: the front bulges outward. `concave`: the front curves inward. */
		bend_mode?: 'off' | 'convex' | 'concave';
		/** Which edges the bend curls. `xz`: the left and right edges. `yz`: the top and bottom edges. Only used when `bend_mode` isn't `off`, but checked even when it is `off`. */
		bend_axis?: 'xz' | 'yz';
		/** The arc the bend spans, in degrees. Below `1`, the relief stays flat. Only used when `bend_mode` isn't `off`, but checked even when it is `off`. */
		bend_angle?: number;
		/** The number of mesh points along the photo's longer side. A higher value keeps finer detail and makes larger files. At the default `1024`, the GLB file is about 40 to 50 MB and the STL file about 80 to 105 MB, and a square photo gives the larger sizes; at `2048`, about 150 MB and 300 MB. A bend… */
		mesh_resolution?: number;
		/** The file formats to generate and return in `model_urls`; listing fewer can shorten the task. An `obj` comes with an `mtl`. STL and 3MF files keep the relief's real size. */
		target_formats?: Array<'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | '3mf'>;
		/** Whether to color the model with the photo. The GLB, OBJ, FBX, and USDZ files carry color. STL and 3MF files stay white. The texture is returned in `output.texture_urls`. */
		color_mapping?: boolean;
	};
	'remesh.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, that produced a 3D model, such as Text to 3D, Image to 3D, Retexture or another Remesh. Remesh reads the task's GLB. Required unless `model_url` is sent. You can also send the `id` of a low-poly model, from `output.low_poly` on an Image to 3D,… */
		input_task_id?: string;
		/** The model to remesh, as a public http(s) URL or a data URI. Supported formats: `.glb`, `.gltf`, `.obj`, `.fbx` and `.stl`, up to 400 MB from a URL or 100 MB as a `data:` URI. A data URI must hold a GLB or glTF file (`data:model/gltf-binary;base64,...`). A GLB, glTF, FBX, or OBJ file over 100 MB… */
		model_url?: string;
		/** The face type of the new mesh. GLB files store triangles only, so a `quad` mesh is saved in a GLB with each quad split into two triangles. To keep the quads, add `obj` or `fbx` to `target_formats`. */
		topology?: 'triangle' | 'quad';
		/** The face count to aim for. */
		target_polycount?: number;
		/** Adaptive face count, from `1` (ultra) to `4` (low): the face count follows the model's surface area. Replaces `target_polycount` when set. */
		decimation_mode?: 1 | 2 | 3 | 4;
		/** The files to produce. Only these formats are generated. Leaving it out, or sending `null` or an empty list, gives `["glb"]`. A `quad` mesh keeps its quads in OBJ and FBX files. STL and 3MF files of a model Meshy generated are scaled down to at most 150 mm on the longest side; uploaded and… */
		target_formats?: Array<
			'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | 'blend' | '3mf'
		> | null;
		/** The width and height, in pixels, of the task's preview images: `512` or `1024`. It applies to `output.thumbnail_url` and to any optional preview you request. Any other value returns `400`. */
		thumbnail_resolution?: 512 | 1024;
	};
	'resize.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, that produced a 3D model, such as Text to 3D, Image to 3D, Remesh or Retexture. Resize returns a GLB. A quad model (such as a `quad` remesh) is resized with it, so a Convert of the Resize task keeps the quads. Required unless `model_url` is sent. */
		input_task_id?: string;
		/** The model to resize, as a public http(s) URL or a data URI. Supported formats: `.glb`, `.gltf`, `.obj`, `.fbx` and `.stl`, up to 400 MB from a URL or 100 MB as a `data:` URI. A data URI must hold a GLB or glTF file (`data:model/gltf-binary;base64,...`). A GLB, glTF, FBX, or OBJ file over 100 MB… */
		model_url?: string;
		/** The model's new height in meters. */
		resize_height?: number;
		/** The new length of the model's longest side in meters: the largest of its bounding-box width, height and depth, such as the arm span of a character in a T-pose. */
		resize_longest_side?: number;
		/** Estimate the object's real-world height and scale the model to it. If no estimate can be made, the task still succeeds without resizing. */
		auto_size?: boolean;
		/** Where the origin goes. Sent without a size, it moves only the origin and the model keeps its size (a `model_url` file its own size). The default applies only with a size. */
		origin_at?: 'bottom' | 'center';
	};
	'retexture.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task you created with the API that produced a 3D model, such as Text to 3D, Image to 3D, Remesh, or another Retexture. Its GLB is the model to texture. An ID that doesn't match a task of yours returns `404`. Required unless you send `model_url`. For a Meshy T3 Preview quad mesh,… */
		input_task_id?: string;
		/** The model to texture, as a public http(s) URL or a data URI. Supported formats: `.glb`, `.gltf`, `.obj`, `.fbx`, and `.stl`, up to 400 MB from a URL or 100 MB as a `data:` URI. A data URI must hold a GLB or glTF file (`data:model/gltf-binary;base64,...`). A GLB, glTF, FBX, or OBJ file over 100… */
		model_url?: string;
		/** Text that describes the new texture, up to 800 characters. A prompt of only spaces counts as not sent. */
		texture_prompt?: string;
		/** An image whose style the texture follows, as a public http(s) URL or a data URI (`data:image/png;base64,...`). JPEG, PNG, or WebP, up to 20 MB and at least 32 pixels on each side. */
		texture_image_url?: string;
		/** One to four reference images of the same object, in the same formats and sizes as `texture_image_url`. The first image is the main reference. Needs `texture_model` `meshy-7` or `meshy-n1`: `meshy-6-lite` returns `400`. An empty list returns `400`. */
		multiview_image_urls?: Array<string>;
		/** The model that generates the texture. A request without it, or with any other value, returns `400`. `meshy-7` makes PBR maps and textures up to 8K. `meshy-n1` makes a 2K base color texture from images only, for 3D models of up to 7,999,999 faces (counted as triangles, so a quad counts as 2).… */
		texture_model: 'meshy-7' | 'meshy-n1' | 'meshy-6-lite';
		/** How to handle the model's UV layout. `auto` keeps the model's UVs when they're usable and generates new ones otherwise. `preserve` keeps the model's UVs; if they all fit in a box smaller than 5% of the UV square, the task fails with `model_insufficient_uv`. `regenerate` always generates new UVs.… */
		uv_mode?: 'auto' | 'preserve' | 'regenerate';
		/** Also generate metallic, roughness, and normal maps. `true` with `meshy-n1` returns `400`. */
		enable_pbr?: boolean;
		/** Base color texture size. `4k` and `8k` aren't available with `meshy-6-lite` or `meshy-n1` and return `400`. */
		texture_resolution?: '2k' | '4k' | '8k' | null;
		/** Remove highlights and shadows from the base color texture. Ignored, because the texture models that `texture_model` takes don't use it. */
		remove_lighting?: boolean | null;
		/** The files to produce. Only these formats are generated. Leaving it out, or sending `null` or an empty list, gives `["glb"]`. STL and 3MF files of a model Meshy generated are scaled down to at most 150 mm on the longest side; uploaded and resized models keep their own size. */
		target_formats?: Array<
			'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | '3mf'
		> | null;
		/** The width and height, in pixels, of the task's preview images: `512` or `1024`. It applies to `output.thumbnail_url` and to any optional preview you request. Any other value returns `400`. */
		thumbnail_resolution?: 512 | 1024;
	};
	'rigging.check': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, that produced a 3D model with a preview image, such as Text to 3D, Image to 3D, Remesh or Retexture. A task that isn't yours or doesn't exist returns 400 (code `input_task_not_found`). A task that hasn't succeeded returns 400 (code… */
		input_task_id: string;
	};
	'rigging.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, that produced a 3D model with a preview image, such as Text to 3D, Image to 3D, Remesh or Retexture. A task that isn't yours or doesn't exist returns 400 (code `input_task_not_found`). A task that hasn't succeeded returns 400 (code… */
		input_task_id?: string;
		/** The character to rig, as a public URL whose path ends in `.glb`, or a data URI of a GLB file, up to 400 MB from a URL or 100 MB as a `data:` URI. The model can have at most 380,000 triangles (a quad counts as 2), and a model with more returns `400`; run Remesh with a `target_polycount` of… */
		model_url?: string;
		/** The kind of character to rig, `biped` (a humanoid) or `quadruped` (a four-legged animal). A quadruped rig takes no `skeleton_template` or `include_fingers` set to `true` (each returns 400 `parameters_conflict`). */
		animation_type?: 'biped' | 'quadruped';
		/** The model's height in meters. Meshy scales the rigged model to this height. Without it, or with 0, the model keeps its own size. A negative value returns 400. */
		height_meters?: number;
		/** The skeleton for the rigged character. If the model can't be rigged on it, the task fails. Animation tasks follow the rig's skeleton. Biped rigs only; a quadruped rig with it returns 400. */
		skeleton_template?:
			| 'meshyrig'
			| 'mixamo'
			| 'ue5_mannequin'
			| 'max_biped'
			| 'unity_humanoid'
			| 'maya_human_ik'
			| 'blender_rigify_basic_human'
			| 'cc5_hd_neutral_base'
			| 'daz_genesis9';
		/** Whether to add finger bones to the character's hands. A quadruped rig or a quad-topology input task returns 400. */
		include_fingers?: boolean;
	};
	'tasks.delete': {
		/** The task ID from the create response. */
		id: string;
	};
	'tasks.get': {
		/** The task ID from the create response. */
		id: string;
	};
	'tasks.list': {
		/** Only tasks of this type. `text-to-3d` matches all three Text to 3D types (`text-to-3d`, `text-to-3d-preview` and `text-to-3d-refine`). Leave it out to include every type. An unknown value returns `400` with the list of valid values. */
		type?: MeshyTaskTypeInput;
		/** The page to return, from 1 to 255. `0` means the first page. */
		page_num?: number;
		/** Items per page, up to 100. A larger value, up to 255, returns 100 items, and `0` means the default. */
		page_size?: number;
		/** `-created_at` (newest first) or `+created_at` (oldest first). In a URL, encode `+` as `%2B`; otherwise it is read as a space and returns `400`. */
		sort_by?: '-created_at' | '+created_at';
	};
	'textTo3d.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** One-call tasks: `true` for a textured model, `false` for the mesh only. With `false`, `texture_model` and the other texture fields are ignored. Ignored with `mode`. */
		should_texture?: boolean | null;
		/** The texture model of a one-call task. Required unless `should_texture` is `false`, and ignored with `mode` (a refine picks its texture model with `ai_model`). Every `ai_model` takes each value, except `meshy-n1` on a `meshy-t3-preview` quad mesh. `meshy-7` makes PBR maps and textures up to 8K.… */
		texture_model?: 'meshy-7' | 'meshy-n1' | 'meshy-6-lite';
		/** Deprecated: stops working on March 15, 2027. Leave it out to make the model in one call. Send it without `should_texture` for a two-step task: `preview` makes an untextured mesh, and `refine` textures a preview's mesh. */
		mode?: 'preview' | 'refine';
		/** What to make, up to 800 characters. Required for one-call and preview tasks. A refine ignores it and uses its preview's prompt. */
		prompt?: string;
		/** Required for a refine: the `id` of a `SUCCEEDED` preview task of yours. Any other ID, such as a one-call task, a teammate's preview or a deleted preview, returns `400`. */
		preview_task_id?: string;
		/** Pick the model from what the user is making. See the "Choose by project" table at https://docs.meshy.ai/api/v2/models.md. For a game asset, a character to rig, or a face-count budget, send `meshy-t2.5` (or `meshy-t2`) with `target_polycount`. The model to use: - `latest` (Meshy 7.5),… */
		ai_model?:
			| 'latest'
			| 'meshy-7.5'
			| 'meshy-7.1'
			| 'meshy-6'
			| 'meshy-6-lite'
			| 'meshy-t2.5'
			| 'meshy-t2'
			| 'meshy-t3-preview'
			| 'meshy-standard-latest'
			| 'meshy-smart-topology-latest'
			| 'meshy-7'
			| 'meshy-n1';
		/** Leave it out: `ai_model` picks the model. Still accepted for backward compatibility: `standard`, or `smart-topology` with a Smart Topology `ai_model`. With `smart-topology` and no `ai_model`, the model `meshy-smart-topology-latest` points to (Meshy T2.5) is used. `standard` with a Smart Topology… */
		model_type?: 'standard' | 'smart-topology';
		/** Geometry detail. `2k` adds the Ultra pass, and `4k` adds a super-resolution pass after it. Both need `meshy-7.5`, `meshy-7.1` or `latest`; another model returns `400`. One-call and preview tasks only: a refine returns `400` for any value, `standard` included. */
		geometry_resolution?: 'standard' | '2k' | '4k' | null;
		/** Whether to remesh the mesh after generation. Defaults to `true` for `meshy-6-lite` and `false` for every other model. `decimation_mode` applies only when the remesh runs, and `topology` when the remesh runs or with `meshy-t3-preview`. One-call and preview tasks only. Ignored with Smart Topology. */
		should_remesh?: boolean | null;
		/** The faces of the remeshed model, or of the `meshy-t3-preview` mesh: `triangle` or `quad`. Defaults to `quad` with `meshy-t3-preview` and `triangle` with every other model. A standard model ignores it without a remesh. `meshy-t2.5`, `meshy-t2` and `meshy-smart-topology-latest` make triangles… */
		topology?: 'triangle' | 'quad';
		/** Adaptive face count for the remesh, from `1` (ultra) to `4` (low). Replaces `target_polycount` when set. One-call and preview tasks only. Ignored with Smart Topology. */
		decimation_mode?: 1 | 2 | 3 | 4;
		/** For a game asset at a set face count, use a Smart Topology model (`meshy-t2.5` or `meshy-t2`) instead of a remesh of a standard model. Target face count. With a remesh: 100 to 300,000, default 30,000. With `meshy-t2.5` or `meshy-smart-topology-latest`: 100 to 30,000, default 15,000. With… */
		target_polycount?: number | null;
		/** Generate a character in a pose. Leave it out for no pose. One-call and preview tasks only. */
		pose_mode?: 'a-pose' | 't-pose';
		/** Text that guides the texture, up to 800 characters. Refine and textured one-call tasks. Send it or `texture_image_url`, not both: both returns `400`. */
		texture_prompt?: string;
		/** An image that guides the texture, as a public URL or a data URI (`data:image/png;base64,...`). JPEG, PNG or WebP, up to 20 MB and at least 32 pixels on each side and at most 178,956,970 pixels (width x height). Refine and textured one-call tasks. Send it or `texture_prompt`, not both: both… */
		texture_image_url?: string;
		/** Also generate metallic, roughness, and normal maps. Refine and textured one-call tasks. */
		enable_pbr?: boolean;
		/** Base color texture size. `4k` and `8k` aren't available with `meshy-6-lite` (`400`). `8k` on a `quad` mesh that wasn't remeshed returns `400`, except on a `meshy-t3-preview` quad mesh. Refine and textured one-call tasks; a preview returns `400` for any value. */
		texture_resolution?: '2k' | '4k' | '8k' | null;
		/** Remove highlights and shadows from the base color texture. Applies to `meshy-6`, is ignored with Meshy 7 (`latest`, `meshy-7.5`, `meshy-7.1`) and Smart Topology models, and returns `400` with `meshy-6-lite` for any value. Refine and textured one-call tasks. */
		remove_lighting?: boolean | null;
		/** The files to produce. Unlike other v2 endpoints, Text to 3D produces every format but `3mf` by default, and doesn't apply the 150 mm print cap: STL files keep the model's size, and a `3mf` file is scaled to 75 mm tall. A quad mesh keeps its quads in OBJ and FBX; GLB, STL, USDZ and 3MF hold… */
		target_formats?: Array<'glb' | 'obj' | 'fbx' | 'stl' | 'usdz' | '3mf'>;
		/** Also render a preview with a transparent background, as `output.alpha_thumbnail_url`. */
		alpha_thumbnail?: boolean;
		/** The width and height, in pixels, of the task's preview images: `512` or `1024`. It applies to `output.thumbnail_url` and to any optional preview you request. Any other value returns `400`. */
		thumbnail_resolution?: 512 | 1024;
		/** Screen `prompt`, `texture_prompt`, and `texture_image_url` for harmful content before generating. Flagged input returns `400`. */
		moderation?: boolean;
		/** Estimate the object's real-world height and scale the model to it. */
		auto_size?: boolean;
		/** Where the origin goes when `auto_size` is `true`. */
		origin_at?: 'bottom' | 'center';
		/** Also make a low-poly model of the result, returned in `output.low_poly`, for 10 more credits, which Meshy refunds if it can't make the low-poly model. One-call and preview tasks only: a refine with it returns 400 (`parameter_invalid_value`, `add_low_poly is not supported for mode=refine`). Needs… */
		add_low_poly?: boolean;
		/** How many faces the low-poly model keeps: `high` more, `low` fewer. Defaults to `low`. Neither sets an exact face count. Sending it without `add_low_poly: true` returns 400 (`parameters_conflict`). */
		low_poly_detail?: 'high' | 'low';
		/** File formats of the low-poly model. `glb` is always included, and repeated values count once. The task succeeds only after every low-poly file is ready, so `fbx` and `usdz` can make it finish later, sometimes by a minute or more. Sending a non-empty list without `add_low_poly: true` returns 400… */
		low_poly_target_formats?: Array<'glb' | 'fbx' | 'usdz'>;
	};
	'textToImage.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** The image model. `nano-banana-2-1` costs 4 credits per request. `nano-banana-pro` needs a Pro plan or higher (`402` otherwise). `gpt-image-2` is OpenAI GPT Image 2; `gpt-image-2-5-flare` and `gpt-image-2-5-sunburst` are OpenAI GPT Image 2.5; `gpt-image-2-6-flare` and `gpt-image-2-6-sunburst` are… */
		ai_model:
			| 'nano-banana'
			| 'nano-banana-2'
			| 'nano-banana-2-lite'
			| 'nano-banana-2-1'
			| 'nano-banana-pro'
			| 'gpt-image-2'
			| 'gpt-image-2-5-flare'
			| 'gpt-image-2-5-sunburst'
			| 'gpt-image-2-6-flare'
			| 'gpt-image-2-6-sunburst';
		/** A description of the image to generate. A prompt of only whitespace returns `400`. */
		prompt: string;
		/** The image's shape. The `nano-banana` models take `1:1`, `16:9`, `9:16`, `4:3` and `3:4`; `3:2` and `2:3` return `400` for them. The GPT Image models take all seven. Can't be sent with `generate_multi_view: true` (`400`). With `pose_mode`, a `nano-banana` model always makes a `3:4` image,… */
		aspect_ratio?: '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '3:2' | '2:3';
		/** `transparent` removes the background and returns a transparent PNG; `opaque` returns the image with the background it was generated with. Multi-view images always have a transparent background: `opaque` with `generate_multi_view: true` returns `400` (`background cannot be opaque when… */
		background?: 'transparent' | 'opaque';
		/** Generate the subject from the front, the side and the back, returned as separate images with a transparent background in `output.image_urls`: usually three, fewer if the views can't all be separated (the task still succeeds). Leave `aspect_ratio` out when this is `true`, and don't send… */
		generate_multi_view?: boolean | null;
		/** Generate a character standing in an A pose or a T pose. Leave it out for no pose. With any `nano-banana` model the image is always `3:4`, whatever `aspect_ratio` says; the GPT Image models keep your `aspect_ratio`. `nano-banana` then runs on `nano-banana-pro`, so a pose with `nano-banana` or… */
		pose_mode?: 'a-pose' | 't-pose';
	};
	'textToMotion.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** The motion to generate, up to 400 characters, such as `A person waves with the right hand, then takes a bow`. A prompt of only spaces returns 400 `prompt must not be empty`. Prompts in other languages are translated to English. */
		prompt: string;
		/** The clip length in seconds, from 2 to 10 in steps of 0.5, such as `3` or `4.5`. Other values return 400 `duration must be between 2 and 10 seconds in 0.5 second steps`. */
		duration: number;
		/** The motion model: `prime` returns an FBX clip, and `swift` returns a BVH clip. The two modes cost different amounts. */
		mode?: 'prime' | 'swift';
	};
	'usage.listTasks': {
		/** The start of the window, as an RFC 3339 timestamp such as `2026-09-01T00:00:00Z`. Tasks created at or after this time are included. Defaults to 30 days before `end_time`. The window can span at most 366 days. In a URL, encode the `+` of an offset such as `+08:00` as `%2B`, or use `Z`. */
		start_time?: string;
		/** The end of the window, as an RFC 3339 timestamp. Tasks created before this time are included. Defaults to now. Must be after `start_time`. */
		end_time?: string;
		/** A comma-separated list of the endpoints to include, by the same names as the `type` values (see `TaskType`), for example `text-to-3d,image-to-3d`. `text-to-3d` covers preview, refine and one-call Text to 3D tasks. Leave it out to include every endpoint. An unknown name returns `400`. */
		endpoints?: string;
		/** Only tasks that finished with this status. Leave it out to include both. */
		status?: 'SUCCEEDED' | 'FAILED';
		/** The page to return, from 1 to 255. `0` means the first page. */
		page_num?: number;
		/** Items per page, up to 100. A larger value, up to 255, returns 100 items, and `0` means the default. */
		page_size?: number;
		/** `-created_at` (newest first) or `+created_at` (oldest first). In a URL, encode `+` as `%2B`; otherwise it is read as a space and returns `400`. */
		sort_by?: '-created_at' | '+created_at';
		/** A comma-separated list of where the tasks came from: `api` (tasks created through the API, with an API key, from Meshy CLI or MCP, or from another app signed in with a Meshy account), `web` (Meshy's own apps, such as the web app, the mobile apps and the browser extension) and `agent` (Meshy's AI… */
		sources?: string;
	};
	'uvUnwrap.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** A `SUCCEEDED` task of yours, created with the API, that produced a 3D model, such as Text to 3D, Image to 3D or Remesh. UV Unwrap reads the task's GLB. Required unless `model_url` is sent. A Meshy T3 Preview quad mesh returns `400` (`input_task_unsupported`), because UV Unwrap would triangulate… */
		input_task_id?: string;
		/** The model to unwrap, as a public http(s) URL whose path ends in `.glb`, or a data URI (`data:model/gltf-binary;base64,...`), up to 400 MB from a URL or 100 MB as a `data:` URI. A GLB over 100 MB must not use Draco compression. Only GLB files are supported; to unwrap another format, run Convert… */
		model_url?: string;
	};
	'videoToMotion.create': {
		/** Your own key-value pairs to store with the task, as comma-separated `key=value` pairs in the W3C Baggage format, for example `user=alex@example.com,team=fab`. At most 64 pairs and 8,192 bytes. Meshy reads it only from API keys of Studio and Enterprise teams and ignores it on other plans. On… */
		metadata?: string;
		/** The video, as a public http(s) URL or a base64 data URI such as `data:video/mp4;base64,...` (media type `video/*` or `application/octet-stream`), of at most 200 MB (200,000,000 bytes) either way. It must be an MP4, MOV or AVI file with H.264, HEVC, MPEG-4 or Motion JPEG video, 2 to 60 seconds… */
		video_url: string;
	};
};

export type MeshyOperationOutputs = {
	'animations.create': MeshyAnimateTask;
	'animations.listLibrary': Array<MeshyAnimationLibraryEntry>;
	'balance.get': MeshyBalance;
	'convert.create': MeshyConvertTask;
	'imageTo3d.create': MeshyImageTo3DTask;
	'imageToImage.create': MeshyImageToImageTask;
	'modelEdit.create': MeshyModelEditTask;
	'multiImageTo3d.create': MeshyMultiImageTo3DTask;
	'print.analyze': MeshyPrintAnalyzeTask;
	'print.createMultiColor': MeshyPrintMultiColorTask;
	'print.repair': MeshyPrintRepairTask;
	'print.split': MeshyPrintSplitTask;
	'relief.create': MeshyReliefTask;
	'remesh.create': MeshyRemeshTask;
	'resize.create': MeshyResizeTask;
	'retexture.create': MeshyRetextureTask;
	'rigging.check': MeshyRiggingCheckTask;
	'rigging.create': MeshyRigTask;
	'tasks.delete': {
		/** Meshy accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': MeshyTask;
	'tasks.list': MeshyTaskList;
	'textTo3d.create': MeshyTextTo3DCreated;
	'textToImage.create': MeshyTextToImageTask;
	'textToMotion.create': MeshyTextToMotionTask;
	'usage.listTasks': MeshyUsageList;
	'uvUnwrap.create': MeshyUVUnwrapTask;
	'videoToMotion.create': MeshyVideoToMotionTask;
};
